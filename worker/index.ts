import { handleNotify404 } from './api/notify-404';
import { handleContact } from './api/contact';
import type { Env, ExportedHandler, ExecutionContext } from './types';
import pageMeta from './page-meta.json';

// Canonical origin — keep in sync with src/config/brand.ts, src/components/CanonicalTag.tsx,
// scripts/generate-page-meta.js and index.html.
const CANONICAL_BASE = 'https://truparcel.com';
const CANONICAL_HOST = 'truparcel.com';

interface PageMeta {
  title?: string;
  h1?: string;
  description?: string;
  // Absolute URL of the page's hero image, used for og:image and twitter:image
  // (and preloaded for LCP). Falls back to the TruParcel logo when omitted.
  heroImage?: string;
  // Up to 3 same-category posts, used to inject static pre-hydration
  // links into blog post pages (see the #root handler below) — mirrors
  // the relatedPosts logic in src/pages/blog/post/page.tsx.
  relatedPosts?: { slug: string; title: string }[];
  // Chronological neighbors (any category), also injected pre-hydration —
  // mirrors the older/newer post lookup in src/pages/blog/post/page.tsx.
  // Unlike relatedPosts (which always surfaces the same top-3-per-category
  // posts to everyone), these give every post exactly one more inbound
  // link regardless of category or recency.
  newerPost?: { slug: string; title: string };
  olderPost?: { slug: string; title: string };
  // page-type-specific JSON-LD (AboutPage, Service, Article, etc.). The
  // Organization (ORG below) is always prepended to the @graph.
  // May be a single schema object or an array of schema objects (e.g. Service + FAQPage).
  schema?: Record<string, unknown> | Record<string, unknown>[];
}

const META: Record<string, PageMeta> = pageMeta;

// Always-present Organization schema. Prepended to the @graph on every page
// the worker rewrites. Keep aligned with the static fallback in index.html
// so .pages.dev preview URLs (which bypass the worker) still get sane data.
const ORG = {
  '@type': 'Organization',
  '@id': `${CANONICAL_BASE}/#organization`,
  name: 'TruParcel',
  url: CANONICAL_BASE,
  logo: `${CANONICAL_BASE}/assets/truparcel-logo.png`,
  image: `${CANONICAL_BASE}/assets/truparcel-logo.png`,
  description:
    'TruParcel helps businesses save 20-30% on parcel shipping through contract analysis, refund auditing, and carrier rate negotiation. Performance-based — clients only pay when TruParcel saves them money.',
  founders: [
    { '@type': 'Person', name: 'James Matthews' },
    { '@type': 'Person', name: 'Mike Hooghkirk' },
    { '@type': 'Person', name: 'Todd Wallin' },
  ],
    address: [
    { '@type': 'PostalAddress', addressLocality: 'Minneapolis', addressRegion: 'MN', addressCountry: 'US' },
    { '@type': 'PostalAddress', addressLocality: 'Fullerton', addressRegion: 'CA', addressCountry: 'US' },
    { '@type': 'PostalAddress', addressLocality: 'Boise', addressRegion: 'ID', addressCountry: 'US' },
  ],
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'customer service',
    telephone: '+1-844-774-4779',
    email: 'info@truparcel.com',
    areaServed: 'US',
  },
};

// Security headers applied to every response the Worker returns.
// X-Frame-Options prevents clickjacking; HSTS forces HTTPS; nosniff stops
// MIME-type sniffing; Referrer-Policy limits referrer leakage.
const SECURITY_HEADERS: Record<string, string> = {
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains; preload',
  'X-Frame-Options': 'SAMEORIGIN',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  // Keep every response (HTML, assets, API, PDFs) out of search indexes.
  'X-Robots-Tag': 'noindex, nofollow, noarchive',
};

// HTML-specific headers. Applied on top of SECURITY_HEADERS for all HTML
// responses. no-store prevents Cloudflare from caching raw HTML at the edge
// and serving it without running the Worker — which would cause crawlers to
// receive un-rewritten responses (missing H1, wrong meta tags, no schema).
// HTML is tiny and the Worker rewrites are fast, so there is no meaningful
// performance cost to bypassing the edge cache for HTML only. Static assets
// (JS, CSS, images) still get full edge caching via their own Cache-Control.
const HTML_CACHE_HEADERS: Record<string, string> = {
  'Cache-Control': 'no-store',
};

function addSecurityHeaders(response: Response, isHtml = false): Response {
  const newHeaders = new Headers(response.headers);
  for (const [key, value] of Object.entries(SECURITY_HEADERS)) {
    newHeaders.set(key, value);
  }
  if (isHtml) {
    for (const [key, value] of Object.entries(HTML_CACHE_HEADERS)) {
      newHeaders.set(key, value);
    }
  }
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers: newHeaders,
  });
}

// Normalize path: strip trailing slash except for root, default empty to '/'.
function normalizePath(pathname: string): string {
  let path = pathname;
  if (path.length > 1 && path.endsWith('/')) {
    path = path.slice(0, -1);
  }
  if (path === '') path = '/';
  return path;
}

function buildSchemaGraph(pageSchema: Record<string, unknown> | Record<string, unknown>[] | undefined): string {
  const graph: unknown[] = [ORG];
  if (Array.isArray(pageSchema)) {
    graph.push(...pageSchema);
  } else if (pageSchema) {
    graph.push(pageSchema);
  }
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': graph,
  });
}

export default {
  async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
    const url = new URL(request.url);

    // www → apex, keeping path and query, so there's one canonical host.
    if (url.hostname === `www.${CANONICAL_HOST}`) {
      url.hostname = CANONICAL_HOST;
      return addSecurityHeaders(Response.redirect(url.toString(), 301));
    }

    // Route API requests to handlers
    if (url.pathname === '/api/notify-404' && request.method === 'POST') {
      return addSecurityHeaders(await handleNotify404(request, env, ctx));
    }

    if (url.pathname === '/api/contact' && request.method === 'POST') {
      return addSecurityHeaders(await handleContact(request, env));
    }

    const path = normalizePath(url.pathname);

    const response = await env.ASSETS.fetch(request);

    // Only rewrite HTML responses. Redirects, JSON, CSS, images, etc. pass
    // through untouched.
    const contentType = response.headers.get('content-type') ?? '';
    if (!contentType.toLowerCase().includes('text/html')) {
      return addSecurityHeaders(response);
    }

    const canonical = path === '/' ? CANONICAL_BASE : `${CANONICAL_BASE}${path}`;
    const meta = META[path];
    const title = meta?.title;
    const h1 = meta?.h1;
    const description = meta?.description;
    const heroImage = meta?.heroImage;

    // Always emit the JSON-LD graph (Organization + optional page schema). For
    // paths not in the manifest (e.g. blog posts) the graph is just the org.
    const schemaJson = buildSchemaGraph(meta?.schema);

    return new HTMLRewriter()
      .on('head', {
        element(el) {
          if (heroImage) {
            el.append(`<link rel="preload" as="image" href="${heroImage}">`, { html: true });
          }
          // TruParcel is a test brand that must never compete with shiprx.com
          // in search. Every HTML page is noindex — belt-and-braces with the
          // X-Robots-Tag header in SECURITY_HEADERS.
          el.append('<meta name="robots" content="noindex, nofollow">', { html: true });
        },
      })
      .on('#root', {
        element(el) {
          if (h1) {
            el.prepend(`\n      <h1 style="position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border-width:0;">${h1}</h1>`, { html: true });
          }
        },
      })
      .on('link[rel="stylesheet"]', {
        element(el) {
          const href = el.getAttribute('href');
          if (href && (href.startsWith('/'))) {
            // Move stylesheet out of critical path by preloading it and
            // switching to stylesheet on load. This improves FCP/LCP.
            el.setAttribute('rel', 'preload');
            el.setAttribute('as', 'style');
            el.setAttribute('onload', "this.onload=null;this.rel='stylesheet'");
            // Add a noscript fallback for when JS is disabled
            el.after(`<noscript><link rel="stylesheet" href="${href}"></noscript>`, { html: true });
          }
        },
      })
      .on('link[rel="canonical"]', {
        element(el) {
          el.setAttribute('href', canonical);
        },
      })
      .on('meta[property="og:url"]', {
        element(el) {
          el.setAttribute('content', canonical);
        },
      })
      .on('title', {
        element(el) {
          if (title) el.setInnerContent(title);
        },
      })
      .on('meta[property="og:title"]', {
        element(el) {
          if (title) el.setAttribute('content', title);
        },
      })
      .on('meta[name="twitter:title"]', {
        element(el) {
          if (title) el.setAttribute('content', title);
        },
      })
      .on('meta[name="description"]', {
        element(el) {
          if (description) el.setAttribute('content', description);
        },
      })
      .on('meta[property="og:description"]', {
        element(el) {
          if (description) el.setAttribute('content', description);
        },
      })
      .on('meta[name="twitter:description"]', {
        element(el) {
          if (description) el.setAttribute('content', description);
        },
      })
      .on('meta[property="og:image"]', {
        element(el) {
          const image = heroImage || `${CANONICAL_BASE}/assets/truparcel-logo.png`;
          el.setAttribute('content', image);
        },
      })
      .on('meta[name="twitter:image"]', {
        element(el) {
          const image = heroImage || `${CANONICAL_BASE}/assets/truparcel-logo.png`;
          el.setAttribute('content', image);
        },
      })
      .on('script[type="application/ld+json"]', {
        element(el) {
          el.setInnerContent(schemaJson, { html: false });
        },
      })
      .transform(addSecurityHeaders(response, true));
  },
} satisfies ExportedHandler<Env>;
