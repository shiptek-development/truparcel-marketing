/**
 * Cross-cutting regression tests for SEO + GTM tracking invariants.
 *
 * Covers source-file invariants that span multiple components / pages and
 * would be expensive to assert per-component:
 *
 *   1. Paid landing pages (/lp/*) — noindex meta, lp_view dataLayer event,
 *      exclusion from sitemap + page-meta + RSS.
 *   2. CTA canonical text — no "Schedule a Call" (old string) or
 *      "Schedule a Consultation" with capital C anywhere in src/, since
 *      either would split the cta_schedule_call GTM trigger.
 *   3. Service FAQ sections — all four carry data-gtm-faq="true" so the
 *      GTM CSS-selector trigger keeps firing.
 *
 * These all check the source files directly (fs.readFileSync + regex) —
 * same approach as tests/admin2/newsletter.test.ts.
 */

import { describe, it, expect } from 'vitest';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';

const REPO_ROOT = resolve(__dirname, '..');

// ── Paid landing pages (/lp/*) ─────────────────────────────────────────────

const LP_DIR = resolve(REPO_ROOT, 'src/pages/lp');
const LP_NAMES = readdirSync(LP_DIR, { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map((d) => d.name);

describe('LP pages — paid landing pages must stay out of organic indexing', () => {
  it('has at least one landing page', () => {
    expect(LP_NAMES.length).toBeGreaterThan(0);
  });

  for (const lp of LP_NAMES) {
    describe(`/lp/${lp}`, () => {
      const src = readFileSync(resolve(LP_DIR, lp, 'page.tsx'), 'utf8');

      it('injects <meta name="robots" content="noindex, follow">', () => {
        // Paid traffic only — Google should never index these. Removing
        // either of these breaks SEO hygiene for paid landing pages.
        expect(src).toMatch(/meta\.name\s*=\s*['"]robots['"]/);
        expect(src).toMatch(/meta\.content\s*=\s*['"]noindex,\s*follow['"]/);
      });

      it(`fires { event: 'lp_view', lp_name: '${lp}' } to dataLayer`, () => {
        // GTM relies on this to bucket paid-traffic conversions per landing
        // page. Renaming the event or lp_name silently breaks attribution.
        expect(src).toContain(`event: 'lp_view'`);
        expect(src).toContain(`lp_name: '${lp}'`);
      });

      it('is registered in src/router/config.tsx', () => {
        const router = readFileSync(resolve(REPO_ROOT, 'src/router/config.tsx'), 'utf8');
        expect(router).toContain(`/lp/${lp}`);
      });
    });
  }


  it('LP routes are NOT in scripts/generate-page-meta.js STATIC_META', () => {
    const pageMeta = readFileSync(resolve(REPO_ROOT, 'scripts/generate-page-meta.js'), 'utf8');
    for (const lp of LP_NAMES) {
      expect(pageMeta).not.toContain(`/lp/${lp}`);
    }
  });

});

// ── TruParcel: whole site stays out of search ───────────────────────────
// TruParcel is a test brand for the same company as ShipRx. It must never
// be indexed or it competes with shiprx.com. These guard every layer.

describe('TruParcel site-wide noindex', () => {
  const read = (p: string) => readFileSync(resolve(REPO_ROOT, p), 'utf8');

  it('worker sends X-Robots-Tag noindex on every response', () => {
    expect(read('worker/index.ts')).toMatch(/'X-Robots-Tag': 'noindex, nofollow/);
  });

  it('worker injects a robots noindex meta into every HTML page (not path-gated)', () => {
    const worker = read('worker/index.ts');
    expect(worker).toContain('<meta name="robots" content="noindex, nofollow">');
    expect(worker).not.toMatch(/isNoindexPath/);
  });

  it('index.html carries a static robots noindex meta (fallback when the Worker is bypassed)', () => {
    expect(read('index.html')).toContain('<meta name="robots" content="noindex, nofollow, noarchive" />');
  });

  it('robots.txt lets search crawlers in to see the noindex and advertises no sitemap', () => {
    const robots = read('public/robots.txt');
    expect(robots).not.toMatch(/^Sitemap:/m);
    const star = robots.split(/\n\s*\n/).find((block) => /User-agent: \*/.test(block)) ?? '';
    expect(star).not.toMatch(/^Disallow: \/\s*$/m);
  });

  it('ships no sitemap, RSS feed or llms.txt', () => {
    for (const f of ['public/sitemap.xml', 'public/feed.xml', 'public/llms.txt']) {
      expect(existsSync(resolve(REPO_ROOT, f))).toBe(false);
    }
  });

  it('never loads ShipRx analytics containers', () => {
    const html = read('index.html');
    expect(html).not.toContain('GTM-TBFJ6SJ4');
    expect(html).not.toContain('xo4f3lnd3p');
    expect(html).toContain('GTM-5ZF2M3V9');
  });
});

// ── Nothing a visitor sees says ShipRx ────────────────────────────────────
// TruParcel is a brand test: no visitor-facing ShipRx address or link. Internal
// plumbing (Postmark sender/recipients in wrangler.jsonc, PigeonAI) is exempt.
// Known exception still open in docs/TODO.md: the ShipRx-branded GRI PDFs.

describe('TruParcel visitor-facing text never says ShipRx', () => {
  // Open items in docs/TODO.md — remove each once it's replaced.
  const ALLOWED = [/ShipRx-GRI-Report\.pdf/, /calendly\.com\/mike-shiprx/];

  function files(dir: string): string[] {
    return readdirSync(resolve(REPO_ROOT, dir), { withFileTypes: true }).flatMap((e) =>
      e.isDirectory() ? files(`${dir}/${e.name}`) : /\.(tsx?|html)$/.test(e.name) && !/\.test\./.test(e.name) ? [`${dir}/${e.name}`] : [],
    );
  }

  it('no @shiprx.com address or shiprx link in src/ or index.html (comments aside)', () => {
    const offenders: string[] = [];
    for (const f of [...files('src'), 'index.html']) {
      readFileSync(resolve(REPO_ROOT, f), 'utf8').split('\n').forEach((line, i) => {
        const code = line.replace(/(?<!:)\/\/.*$|\/\*.*?\*\/|<!--.*$|^\s*\*.*$/g, '');
        if (/shiprx/i.test(code) && !ALLOWED.some((re) => re.test(code))) offenders.push(`${f}:${i + 1}: ${line.trim()}`);
      });
    }
    expect(offenders).toEqual([]);
  });
});

// ── TruParcel lead emails never go to James ──────────────────────────────

describe('TruParcel notification recipients', () => {
  it('wrangler.jsonc recipients exclude James', () => {
    const wrangler = readFileSync(resolve(REPO_ROOT, 'wrangler.jsonc'), 'utf8');
    const line = wrangler.split('\n').find((l) => l.includes('"POSTMARK_INTERNAL_EMAILS"')) ?? '';
    expect(line).toContain('@shiprx.com');
    expect(line.toLowerCase()).not.toMatch(/\b(james|jim)@/);
  });
});

// ── CTA canonical text ─────────────────────────────────────────────────────

describe('CTA canonical text — Schedule a consultation (lowercase c)', () => {
  // Per CLAUDE.md: the cta_schedule_call GTM trigger matches
  // "Schedule a consultation" case-sensitively (changed from "Schedule a
  // call" on 2026-08-17). A stray capital-C variant, or a leftover instance
  // of the old string, creates a second trigger / drops out of the trigger
  // entirely and splits or loses conversion data.
  function walkTsx(dir: string, acc: string[] = []): string[] {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const full = resolve(dir, entry.name);
      if (entry.isDirectory()) walkTsx(full, acc);
      else if (entry.name.endsWith('.tsx') && !entry.name.endsWith('.test.tsx')) acc.push(full);
    }
    return acc;
  }

  it('no .tsx file in src/ contains "Schedule a Consultation" with capital C', () => {
    const offenders: string[] = [];
    for (const file of walkTsx(resolve(REPO_ROOT, 'src'))) {
      const content = readFileSync(file, 'utf8');
      if (/Schedule a Consultation\b/.test(content)) {
        offenders.push(file.replace(REPO_ROOT + '/', ''));
      }
    }
    expect(
      offenders,
      `These files use "Schedule a Consultation" (capital C). Use "Schedule a consultation" — see CLAUDE.md → CTA Text Standards.\n${offenders.join('\n')}`,
    ).toHaveLength(0);
  });

  it('no .tsx file in src/ still contains the old "Schedule a call" string', () => {
    const offenders: string[] = [];
    for (const file of walkTsx(resolve(REPO_ROOT, 'src'))) {
      const content = readFileSync(file, 'utf8');
      if (/Schedule a call\b/.test(content)) {
        offenders.push(file.replace(REPO_ROOT + '/', ''));
      }
    }
    expect(
      offenders,
      `These files still use the retired "Schedule a call" string. Use "Schedule a consultation" — see CLAUDE.md → CTA Text Standards.\n${offenders.join('\n')}`,
    ).toHaveLength(0);
  });
});

// ── FAQ GTM tracking attribute ─────────────────────────────────────────────

describe('Service FAQ sections — data-gtm-faq attribute', () => {
  // A GTM trigger fires faq_toggle when an element matching
  // [data-gtm-faq="true"] is clicked. Removing the attribute silently
  // disables FAQ-engagement tracking on that page.
  const FAQ_FILES = [
    'src/pages/services/refund-auditing/components/FaqSection.tsx',
    'src/pages/services/contract-analysis/components/FaqSection.tsx',
    'src/pages/services/rate-negotiation/components/FaqSection.tsx',
    'src/pages/services/shipping-strategy/components/FaqSection.tsx',
  ];

  for (const rel of FAQ_FILES) {
    it(`${rel} sets data-gtm-faq="true" on the toggle button`, () => {
      const src = readFileSync(resolve(REPO_ROOT, rel), 'utf8');
      expect(src).toContain('data-gtm-faq="true"');
    });
  }
});
