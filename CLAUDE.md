# TruParcel — AI Assistant Context

## Project Overview

This is the **TruParcel** marketing website — a targeted brand test for the same company as ShipRx
(same team, offices, phone; leads go to the ShipRx inboxes). It was bootstrapped on 2026-12-02 from a
snapshot of `shiptek-development/marketing-website` `origin/master` (fetched 2026-11-20), then
restyled to the TruParcel brand standards. Everything below "Tech Stack" is inherited from the ShipRx
repo and still describes how the code works; brand/copy rules are overridden by this section.

### Hard rules for this repo

1. **The site must never be indexed.** It would compete with shiprx.com. Noindex is enforced in four
   places — keep all of them: `X-Robots-Tag` in `SECURITY_HEADERS` (`worker/index.ts`), the robots meta
   the Worker injects on every HTML page, the static robots meta in `index.html`, and `public/robots.txt`
   (which deliberately *allows* `User-agent: *` so crawlers can see the noindex, blocks AI crawlers, and
   lists no sitemap). There is no sitemap, RSS feed or `llms.txt`. Guarded by the
   "TruParcel site-wide noindex" block in `tests/seo-tracking-invariants.test.ts`.
2. **Never reuse ShipRx analytics.** GTM container is TruParcel's `GTM-5ZF2M3V9` (in `index.html`);
   Clarity loads only from `VITE_CLARITY_ID`. ShipRx's `GTM-TBFJ6SJ4` must never appear here. Search Console = a DNS-verified domain property once the domain is on
   Cloudflare (it will mostly report "Excluded by noindex"; GA4 + Clarity are the real measurement).
3. **Never deploy over ShipRx.** The Worker is named `truparcel-marketing` in `wrangler.jsonc`. CI deploys
   only when the repo variable `DEPLOY_ENABLED=true` is set.
4. **Domain: `truparcel.com`** (DNS on Cloudflare since 2026-12). The Worker is bound to the apex and `www`
   as custom domains in `wrangler.jsonc`; `www` 301s to the apex. The canonical origin also appears in
   `src/config/brand.ts`, `src/components/CanonicalTag.tsx`, `scripts/generate-page-meta.js` and `index.html`.
5. **Lead emails never go to James.** Recipients are the `POSTMARK_INTERNAL_EMAILS` var in `wrangler.jsonc`
   (Mike, Todd, Josue), and `worker/api/contact.ts` drops `EXCLUDED_RECIPIENTS` (`james@` / `jim@shiprx.com`)
   even if someone adds them back. Guarded by tests. Don't create a `POSTMARK_INTERNAL_EMAILS` secret.
   Test leads: a submission whose company is "Internal Test" emails only `TEST_LEAD_RECIPIENT` (Josue);
   it's still stored in PigeonAI.
6. **Lead source.** Contact submissions and 404s go to PigeonAI website-intake (`worker/api/pigeonai.ts`), which
   stamps every record `site: 'truparcel'`; the careers form sends `site=truparcel` too. The contact form also
   passes `siteBrand` (from the `SITE_BRAND` Worker var) to the Postmark `InternalContactForm` template.
   Form ids are `truparcel-*` (ShipRx's are `shiprx-*`). Requires PigeonAI with the `site` field
   (shiptek-pigeonai `feat/website-site-marker`); older PigeonAI ignores it and files records as ShipRx.

Open work and pending decisions: [`docs/TODO.md`](./docs/TODO.md).

### Brand

Source of truth: `docs/brand/TruParcel_Brand_Standards.pdf` and `docs/brand/TruParcel_Logo.pdf`.
The `docs/brand/*.md` voice/messaging files are inherited from ShipRx and are reference only.

- Palette: TruParcel Blue `#0F9ED9` (primary actions/accents; hover `#0B85B8`), Parcel Slate `#2E4F5F`
  (text, dark sections; deeper slate `#1D3540` / `#26434F` for hero/footer), Light Parcel Blue `#99C5EA`,
  Sky Blue `#88CFEC`, Soft Gray `#F3F4F5`, White. Colors are inline hex in Tailwind classes (as in ShipRx).
- Type: Inter (self-hosted variable font, `src/assets/fonts/inter-*.woff2`).
- Logos (`public/assets/`): `truparcel-logo.png` (light backgrounds), `truparcel-logo-dark-bg.png`
  (dark backgrounds), `truparcel-icon.png` (compact mark only). Rendered unaltered from the supplied PDF —
  never redraw, recolor or retype them.
- Voice direction (Todd, 2026-12): light, results-driven, built around truth, savings and ROI — less
  technical, fewer specs. Lead with the financial result; only verified proof; no guaranteed savings.

### Not carried over from ShipRx

Blog + RSS, Decap/admin2 CMS and newsletter, the `claude-proxy`/`cms-auth` workers, the savings
calculator (CTAs that pointed to it now go to `/contact` or were removed), Mailchimp popup, sitemap,
legacy `_redirects`, social profile links (empty in `brand.ts` until TruParcel has its own).

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 19 + TypeScript |
| Build tool | Vite |
| Styling | Tailwind CSS |
| Config | tailwind.config.ts, tsconfig.app.json, vite.config.ts |
| Entry point | src/App.tsx |
| CI/CD | GitHub Actions |
| Hosting | Cloudflare Workers + Assets (`wrangler.jsonc` is source of truth) |

---

## Repository Structure

```
/
├── .github/
│   └── workflows/          # GitHub Actions CI/CD pipelines
├── docs/                   # Brand, direction, GTM docs — see docs/README.md
├── public/                 # Static assets (images, pdfs, etc.)
│   ├── _redirects          # Host-level redirects (blog/calculator → TruParcel pages)
│   ├── robots.txt          # Allows crawlers so they see noindex; blocks AI crawlers
│   ├── assets/             # Logos, page images, PDFs
│   └── img/                # Author images + 404 image
├── scripts/
│   ├── generate-page-meta.js # Builds worker/page-meta.json — runs as `prebuild`
│   ├── resize-images.js
│   └── subset-icons.js
├── worker/                 # Cloudflare Worker (meta rewrite, noindex, /api/*)
├── src/
│   ├── components/         # Reusable React components
│   ├── pages/              # Page-level components
│   ├── router/             # Route table
│   ├── config/             # Brand config (see Brand Config section)
│   └── App.tsx             # Root component and routing
├── CLAUDE.md               # This file
├── README.md               # Developer entry doc
├── tailwind.config.ts
├── tsconfig.app.json
└── vite.config.ts
```

---

## Brand Config (Architecture for Future Phase 2)

The codebase should be architected to support brand switching even though Phase 2 has not started. When the time comes, a single config file will control all brand-specific values.

**Do not hardcode brand values directly in components.** Always reference them through the brand config pattern so Phase 2 can be implemented with minimal changes.

```typescript
// src/config/brand.ts — FUTURE STRUCTURE (not yet implemented)
export interface BrandConfig {
  name: string;           // "ShipRx" | "TRU Parcel"
  tagline: string;
  logo: string;           // path to logo asset
  primaryColor: string;   // Tailwind color or hex
  accentColor: string;
  email: string;
  phone: string;
  domain: string;
}
```

**Current state:** `src/config/brand.ts` holds the TruParcel values (`VITE_BRAND=truparcel`). When adding new components, use a single source of truth for brand name, logo, colors, and contact details rather than repeating them inline. This makes Phase 2 a config swap rather than a find-and-replace.

---

## Environment Variables

See `.env.example` — Postmark and PigeonAI values for the Worker (`.dev.vars` locally,
`wrangler secret put` in production), plus `VITE_API_BASE`, `VITE_CALENDLY_URL`, `VITE_BRAND=truparcel`
and `VITE_CLARITY_ID`. GA4 runs inside GTM, so there is no GA4 env var.

Never commit .env files. Use .env.example to document required variables.

---

## Key Pages

| Route | Description |
|-------|-------------|
| / | Homepage — single long scrolling page with anchor sections |
| /about | About page — team, founding story, locations |
| /careers | Careers page — "Small but mighty" team and hiring status |
| /contact | Contact page — form and scheduling |
| /services/contract-negotiation | Contract negotiation service page |
| /services/invoice-auditing | Invoice auditing service page |
| /resources/carrier-guides | Carrier guides index |
| /resources/carrier-guides/fedex | FedEx carrier guide |
| /resources/carrier-guides/ups | UPS carrier guide |
| /resources/carrier-guides/usps | USPS carrier guide |
| /resources/carrier-guides/dhl | DHL carrier guide |
| /resources/carrier-guides/regional-carriers | Regional carriers guide |
| /resources/carrier-guides/freight | Freight (LTL/FTL) carrier guide |
| /resources/case-studies | Case studies |
| /resources/gri-report | GRI report and historical data |
| /privacy | Privacy policy |

`/savings-calculator` and `/blog` redirect (302); the four old ShipRx service URLs (`refund-auditing`,
`contract-analysis`, `rate-negotiation`, `shipping-strategy`) 301 to the two above — see `public/_redirects`.

### Paid landing pages (`/lp/*`)

Dedicated single-page conversion funnels for paid traffic — **never link to these from organic site navigation**. Each page injects `<meta name="robots" content="noindex, follow">` at mount and fires a `lp_view` GTM event with the matching `lp_name`. They are intentionally excluded from `page-meta.json`.

| Route | `lp_name` | Notes |
|-------|-----------|-------|
| /lp/parcel-audit | parcel-audit | Audit-focused funnel |
| /lp/rate-negotiation | rate-negotiation | Negotiation-focused funnel |
| /lp/contract-analysis | contract-analysis | Contract-analysis funnel |
| /lp/competitor | competitor | Competitor-conquest funnel |

Invariants are guarded by `tests/seo-tracking-invariants.test.ts`. When adding a new LP, copy an existing page as a starting point — the noindex meta and `dataLayer.push` block must remain.

---

## Homepage Anchor Sections

The homepage is a single long page. Navigation anchor links jump to these section IDs:

| Section | Anchor ID |
|---------|----------|
| What We Do / Services | #services |
| How It Works / Process | #process |
| Why TruParcel | #why-us |
| Client Results / Testimonials | #testimonials |
| Get Started / Contact | contact |

---

## Navigation Structure

```
Logo
├── Contract Negotiation → /services/contract-negotiation
├── Invoice Auditing → /services/invoice-auditing
├── How It Works → /#process   (homepage anchor)
├── Results → /resources/case-studies
├── About → /about
├── Contact → /contact
└── [Get Your Shipping Savings Review] CTA → /contact

Flat, per the brand guide. Desktop links show from `lg`; below that the hamburger menu.
GRI report and carrier guides are no longer in the nav (pages still exist, linked from the footer/content).
```

**Important:** "How It Works" is a homepage anchor link. When clicked from any page other than the homepage, navigate to / first then scroll to the anchor. On mobile, visually distinguish anchor links from page links in the hamburger menu.

---

## Content Voice & Tone

**Do not change the voice or tone without explicit instruction.** The full guide is [`docs/brand/voice.md`](./docs/brand/voice.md); positioning, approved claims, and contact details are in [`docs/brand/messaging.md`](./docs/brand/messaging.md). The rules most often broken:

- Savings: **20–30% average, up to 40%** — never "up to 20–30%" or "20–40%". Don't invent new stats.
- Never use "re-engineering"; never imply the client's operation is broken.
- No superlatives without proof. ShipRx is a partner/guide, the customer is the hero.
- Contact details come from `src/config/brand.ts`, never hardcoded.

---

## CTA Text Standards

CTA text must be **exactly consistent** — GTM triggers match on exact text, so a capital-letter difference splits conversion data. Full rules, history, and GTM implications: [`docs/brand/ctas.md`](./docs/brand/ctas.md).

| CTA | Canonical text |
|-----|---------------|
| Primary CTA (nav, footer, hero, contact submit) | `Get Your Shipping Savings Review` |
| Contact form heading | `Get your shipping savings review` |
| Calendly / strategy call button (secondary) | `Schedule a consultation` (lowercase "c") |
| Page-level contextual CTA | Varies — sentence case |

Before adding a CTA, check this table. Never re-introduce "See My Savings", "Free Analysis" or "Schedule a call" wording in the spots above.

---

## Careers Form → PigeonAI

`src/pages/careers/components/CareersForm.tsx` posts `multipart/form-data` (fields + resume) directly to PigeonAI at `${VITE_API_BASE}/api/public/careers/applications` — the same pattern as the savings calculator. Applicants are stored in PigeonAI and viewed in its **Career Manager** (backend module `career-manager`). There is no worker route for careers.

- Field names (`first_name`, `last_name`, `email`, `phone`, `linkedin`, `department`, `experience`, `referral`, `resume`) are bound by name on the backend — renaming one silently drops it. `CareersForm.test.tsx` pins the contract.
- `website` is a hidden honeypot; PigeonAI discards any submission where it's filled.
- Resume limit is 5 MB (PDF/DOC/DOCX) — keep in sync with `MAX_RESUME_BYTES` in the backend.
- Success fires `talent_profile_submitted` to the dataLayer.
- **TODO:** no email is sent when someone applies. Notification is planned in PigeonAI (`career-manager` module README → TODO), not in the worker.

---

## Redirects

Host-level redirects live in **`public/_redirects`** (Cloudflare Pages format: `<source> <destination> <status>`). Use `301` for permanent moves. Always include both trailing-slash variants for legacy URLs, since old backlinks may point to either.

```
/parcel-audit                /services/refund-auditing  301
/services/parcel-audit        /services/refund-auditing  301
```

Prefer host-level redirects to SPA-internal ones — they return real 301s before the bundle loads, which is what search engines want. SPA-level `<Navigate>` entries in `src/router/config.tsx` are acceptable as a safety net but shouldn't be the primary mechanism.

**404 telemetry:** `src/pages/NotFound.tsx` fires `/api/notify-404` with the requested URL and referrer on every miss. After any IA change, watch this signal for legacy URLs that need new redirect rules.

---

## Page Metadata (Worker-rewritten per route)

`worker/page-meta.json` is **generated** by `scripts/generate-page-meta.js` — never edit it by hand. The generator runs as `prebuild` so every `npm run build` ships a fresh manifest. Trigger manually with `npm run page-meta`.

The worker reads this manifest at request time and uses `HTMLRewriter` to replace these tags in the pre-hydration HTML based on `url.pathname`:
- `<title>` (uses `meta.title`)
- `<meta property="og:title">` and `<meta name="twitter:title">` (uses `meta.title`)
- `<meta name="description">` (uses `meta.description`)
- `<meta property="og:description">` and `<meta name="twitter:description">` (uses `meta.description`)
- `<meta property="og:image">` and `<meta name="twitter:image">` (uses absolute `meta.heroImage` or falls back to logo)
- `<h1>` (uses `meta.h1` — prepended to `#root`, hidden from users but visible to crawlers)
- `<link rel="canonical">` (uses `https://shiprx.com<normalized-path>`)
- `<meta property="og:url">` (same canonical URL)
- `<script type="application/ld+json">` — the inner JSON is rebuilt as `{ "@context": "https://schema.org", "@graph": [ORG, …meta.schema] }`. The `ORG` is the always-present Organization schema defined in `worker/index.ts`. Per-page schemas live in `meta.schema` (defined in `STATIC_META` in the generator script) and may be any Schema.org type: `AboutPage`, `ContactPage`, `Service`, `Article`, `CollectionPage`, `WebApplication`, `Blog`, etc.

Without this, every URL would serve `index.html`'s homepage metadata — flagged by SEO tools as duplicate titles + duplicate descriptions on every page.

The source is the `STATIC_META` constant in `scripts/generate-page-meta.js` — it must mirror the intended title/description for each route.

### SEO rules enforced at generation time

These are **applied automatically** in `generate-page-meta.js`. Constants live at the top of the script if they need tuning.

| Field | Limit | Behavior on overflow |
|---|---|---|
| Title | ≤ 60 chars | If `body + " | ShipRx"` exceeds 60, the brand suffix is dropped. If the body alone is over 60, it's shipped as-is and **logged as a warning** |
| Description | ≤ 158 chars | Trimmed at the last word boundary before 158. |
| H1 | Unique per page | Manifest `h1` is injected by Worker. React components must also render exactly one `<h1>`. |

Run `npm run page-meta` to see the current overflow report.

### SEO rules to follow when authoring content

1. **Every page must have a unique title, description, and H1.** Duplicates across pages are an SEO regression.
2. **Each page must have exactly one <h1> tag.** Our strategy uses static H1 injection for crawlers and a single visible H1 in the Hero section for users.
3. **Blog posts automatically get Article schema** with headline, author, date, and breadcrumbs via `scripts/generate-page-meta.js`.
4. **Avoid the word "re-engineering"** — see Content Voice & Tone above.
- **Stick to "20-30% average annual savings"** in descriptions.
- **Asset Optimization:** Always self-host fonts and images. Do not use external CDNs like `public.readdy.ai` or Google Fonts. This improves LCP, prevents CLS, and reduces external round-trips.
- **Internal Linking:** Use React Router `Link` components for all internal navigation to ensure SPA performance and crawler discovery.
- **Don't keyword-stuff.** Each page's title and description should describe *that* page, not be a list of carrier names. The static-page rewrites in `STATIC_META` are a reference for the right level of specificity.

### SEO: Internal Linking & Static Fallback

To ensure search engines can find every page (avoiding "orphaned pages"), we use a dual-layer linking strategy:

1. **SPA Links:** Every internal link in the React app must use the `Link` component from `react-router-dom`. Avoid `window.location` or `<a>` tags for internal routes unless they are hash anchors.
2. **Static Fallback:** `index.html` contains a visually hidden (off-screen) `<nav>` inside `#root` with standard `<a>` links to all primary pages, including every individual carrier guide page (not just the `/resources/carrier-guides` hub — see 2026-08-02 fix below). This ensures that even crawlers that don't execute JavaScript can discover the site's structure.
3. **Breadcrumbs:** Service and resource pages include Schema.org Breadcrumbs (generated in `scripts/generate-page-meta.js`) to help Google understand hierarchy.
4. **Cards must use real links, not `onClick` + `navigate()`:** any clickable card/tile that routes to an internal page must be (or wrap) a `Link`/`<a href>`, never a `<div onClick={() => navigate(...)}>`. An `onClick`-only "link" is invisible to every crawler, JS-executing or not — this caused `/resources/carrier-guides/{fedex,ups,usps,dhl,regional-carriers,freight}` to show zero inbound links in an SE Ranking audit until fixed 2026-08-02 (`CarrierHubSection.tsx`, now uses `motion(Link)`).

### SEO: H1 Heading Strategy

The `<h1>` tag is the most important on-page SEO element after the `<title>`.
- **Static Injection:** The Cloudflare Worker injects a visually hidden (off-screen) `<h1>` into the `#root` container per-route (matching `page-meta.json`). This ensures crawlers see a primary heading even without JS.
- **No Static Fallback in index.html:** To avoid duplicate H1 tags, `index.html` does not contain a static `<h1>`. The Worker is the sole source of the pre-hydration H1.
- **User-Facing H1:** Every page component must render exactly one visible `<h1>` (usually in the `HeroSection`). React replaces the Worker's injected H1 upon hydration.
- **Uniqueness:** `<title>` and `<h1>` must never be identical. The `generate-page-meta.js` script enforces this by ensuring titles always include a brand identifier (prefix/suffix).

### SEO: Asset Optimization (Self-Hosting)

All performance-critical assets are self-hosted to improve Core Web Vitals (LCP, CLS, FCP):
- **Fonts:** Sora and DM Sans are hosted in `src/assets/fonts/` and bundled by Vite. We do not use Google Fonts.
- **Images:** All hero and section images are hosted in `public/assets/images/`. We do not use external image hosts (e.g., `readdy.ai`).
- **Optimization:** Images should be served in modern formats (WebP/AVIF where possible) and sized correctly for their containers.

### When adding a new top-level route, update three places

1. `src/router/config.tsx` — the route table
2. `scripts/generate-page-meta.js` — `STATIC_META` (title + description + optional `schema` for JSON-LD)
3. The inline `<title>` tag inside the new page component (`src/pages/.../page.tsx`) — keep in sync with the manifest entry so pre- and post-hydration HTML agree


**When the generator schema changes** (e.g. adding a new field like `heroImage`), run `npm run page-meta` and commit the regenerated `worker/page-meta.json` *in the same commit* as the generator/worker change. The committed manifest is the source the deployed Worker reads — shipping the new generator logic without the regenerated manifest leaves the new field undefined on every page, so the Worker silently falls back to defaults.

### Picking a JSON-LD schema type for a new page

Match the page intent to a Schema.org type. Helpers in `scripts/generate-page-meta.js` cover the common cases — `pageRef()` for generic page types, `service()` for service offerings, `breadcrumbs()` for nested-page breadcrumbs.

| Page intent | Schema.org type to use |
|---|---|
| Marketing / informational page that is its own entity | `WebPage`, `AboutPage`, `ContactPage` |
| A service ShipRx offers (audit, negotiation, etc.) | `Service` (with `provider` referencing `ORG_ID`) |
| Long-form editorial content (guide, report) | `Article` (set `headline`, `articleSection`, `publisher`) |
| Index/landing for a collection of items | `CollectionPage` (set `breadcrumb`) |
| Blog index | `Blog` (set `publisher`) |
| Interactive tool / calculator | `WebApplication` (set `applicationCategory`, `offers`) |
| Structured data / tabular dataset | `Dataset` (set `license: 'https://creativecommons.org/licenses/by-nd/4.0/'` — required) |
| Page that shouldn't be indexed (results, 404, internal) | No schema, plus `<meta name="robots" content="noindex, follow">` in the page component |

For nested pages, add a `breadcrumb` field using the `breadcrumbs()` helper. The last crumb is the current page and intentionally has no `url` (it's the destination).

### Where the Organization schema lives

`ORG` is hardcoded in two places that must stay in sync:

1. `worker/index.ts` — the source of truth, prepended to every page's `@graph` at request time
2. `index.html` — the static fallback used when the worker is bypassed (`.pages.dev` preview URLs, local dev)

If you update `ORG` (name, address, contact info, social profiles), update both. They are intentionally not factored into a shared file because index.html is consumed by Vite at build time before the worker is bundled — splitting would add cross-tooling complexity for ~30 lines of mostly-stable data.

---

## Known Issues / Enhancements

- [ ] Calendly conversion tracking currently uses a button click proxy (`schedule_call_clicked`). For actual booking completions, set a post-booking redirect URL in Calendly settings (Event Type → Confirmation Page → Redirect to external site: `https://shiprx.com/contact?booked=1`) and add detection in `contact/page.tsx` and `home/components/ContactSection.tsx`: on mount, check `new URLSearchParams(window.location.search).get('booked') === '1'` and push `{ event: 'calendly_booking_completed' }` to the dataLayer.
- [ ] **Post-deploy smoke test + auto-rollback.** Guard against deploys that break routing (e.g. the `/admin` & `/admin2` redirect-loop fixed by setting `assets.html_handling: "drop-trailing-slash"` in `wrangler.jsonc`). Three layers, all in the existing single-job `.github/workflows/ci.yml`:
  1. **Cheap preventive guard** — a Vitest test that parses `wrangler.jsonc` and asserts `assets.html_handling === 'drop-trailing-slash'`, so the regression is caught in the existing test step before deploy.
  2. **Smoke step** (after `Deploy to Cloudflare Workers`, gated to `master` push / manual) — `curl --max-redirs 3` against prod and assert 200 for `/`, `/contact`, `/about` (and 301 for `www`). The low `--max-redirs` turns a redirect loop into a hard failure instead of a hang.
  3. **Rollback step** (`if: failure() && steps.smoke.outcome == 'failure'`) — `npx wrangler rollback` reverts to the previous deployment. Note: with Workers + Static Assets the asset bundle is part of each Worker version, so rollback reverts worker **and** asset/config together. Verify the non-interactive flag (`--yes` vs `-y`) against the pinned wrangler version before wiring it in. Caveat: rollback is after-the-fact (a bad version is live for seconds-to-~1min), which is why layer 1 is the real safeguard.

---

## GitHub Actions

- **`ci.yml`** — on pushes and PRs to `master`: page-meta, type-check, lint, tests, build. Deploys to the
  `truparcel-marketing` Worker on `master` pushes only when the repo variable `DEPLOY_ENABLED=true`.
- **`manual-deploy.yml`** — manual build + deploy (workflow_dispatch).

---

## Working with This Codebase

**After making any code changes, always run:**
```bash
npm run lint:fix
```
Then verify no errors remain with `npm run lint`. Do not consider a task complete if lint errors are present.
Last always check markdown files to see if any updates should be made.

**SEO Impact Check:** After any change, evaluate and highlight potential negative SEO impacts. Check for:
- Heading hierarchy regressions (multiple H1s, skipping levels)
- Meta tag changes (title/description uniqueness and length)
- Indexability (robots.txt, noindex tags)
- Sitemap consistency
- Internal linking/orphaned pages
- Site performance (LCP/CLS impact from new assets)

**When making content changes:**
- All copy changes should match [`docs/brand/voice.md`](./docs/brand/voice.md) and [`docs/brand/messaging.md`](./docs/brand/messaging.md)
- Check the known issues list before making related changes
- Savings percentages must be consistent — see `docs/brand/messaging.md`
- If the change reflects a new decision (copy rule, CTA, positioning), add an entry to `docs/direction/decisions.md`

**When making component changes:**
- Do not hardcode brand values — reference config
- Keep anchor IDs consistent with the Navigation Structure section
- Mobile-first — all components must be responsive

**When adding new pages:**
- Add the route to the Key Pages table in this file
- Add internal links from relevant existing pages
- Follow the existing page structure patterns

**When working on the codebase:**
- Ensure conversion events remain tracked — form submission and CTA clicks.
- Maintain the brand config architecture for the upcoming Phase 2 test.
