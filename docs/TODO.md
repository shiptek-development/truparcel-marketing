# TruParcel — things to do or decide

Working list for the TruParcel site. Work through as time permits; check items off in the PR that
does them, and add new ones as they come up. Hard rules (noindex, own analytics, never deploy over
ShipRx) are in `CLAUDE.md`.

_Started 2026-12-02._

## Decide

- [ ] **Button / link contrast.** White text on TruParcel Blue `#0F9ED9` is ~3:1; the brand guide
      allows it only for large bold text, and blue as small text on white fails too. Options: a
      darker blue for buttons + small text, or larger/bolder button labels. Fold into the copy pass.
- [ ] **Savings calculator** — left out for now. Bring back? It posts to PigeonAI (site marker is
      ready) and emails the visitor their estimate, so it would need a TruParcel sender address
      verified in Postmark — a shiprx.com sender would give the test away. (Internal lead emails
      can keep the shiprx.com sender; visitors never see them.)
- [x] Site shows `info@truparcel.com` / `careers@truparcel.com` (guarded by a test).
- [ ] Make `info@` and `careers@truparcel.com` actually receive mail (e.g. Cloudflare Email Routing
      → the ShipRx inboxes).
- [ ] **Social profiles** — none linked yet (`brand.ts`). Create TruParcel ones, or stay without?
- [x] **Proof approved** (2026-12-12): 20–30% avg / up to 40%, no upfront cost / performance-based,
      the 3 homepage testimonials, client logo ticker.
- [ ] **Still unconfirmed proof:** "$1B+ recovered" (invoice-auditing page), "48 hours" turnaround
      (invoice-auditing hero + FAQ), and the case studies behind the "Results" nav link.
- [ ] **Which ShipRx changes to bring over** since the snapshot (`b1cf148` → `b2ce44b`):
      website-intake (contact/404/calculator → PigeonAI), 404 digest instead of per-hit emails,
      `/report/gri/latest` link, `/meet-now` → Calendly, Pages-preview cleanup CI.
- [ ] **Alternate logo** Todd mentioned — revisit later; using the original for now.

- [ ] **Calendly link** is still Mike's ShipRx one (`calendly.com/mike-shiprx`, set in
      `src/config/brand.ts` → `calendlyUrl`). New TruParcel event/slug, or hide the booking button?
- [ ] **GRI report PDFs** are ShipRx-branded (file names and contents). Wait for Todd's TruParcel
      version, or hide the downloads until then?

## Do

### Launch / infrastructure
- [x] Domain on Cloudflare; Worker bound to `truparcel.com` + `www` (www → apex 301).
- [x] Lead notifications exclude James (`wrangler.jsonc` recipients + code guard).
- [ ] Search Console: add a **domain property** verified by DNS (expect mostly "Excluded by noindex").
- [ ] GA4: create the TruParcel property and add its tag inside GTM `GTM-5ZF2M3V9`.
- [ ] Clarity: create a TruParcel project; set repo variable `VITE_CLARITY_ID`.
- [x] Cloudflare/GitHub setup: repo secrets `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`,
      `DEPLOY_ENABLED=true`; Worker secrets `POSTMARK_SERVER_TOKEN` and `PIGEONAI_INTAKE_SECRET`
      (all set 2026-12-12; recipients are a var, not a secret).
- [x] First deploy — live on truparcel.com.
- [ ] Verify live: every response has `X-Robots-Tag: noindex`, and a test contact submission reaches
      the inboxes (not James) and shows in PigeonAI as `site: truparcel`.
- [ ] Postmark: add `{{siteBrand}}` to the `InternalContactForm` template subject so TruParcel
      leads are distinguishable (the Worker already sends it).

### Lead tracking in PigeonAI
- [x] PigeonAI: `site` field on website-intake records + careers applications, `site=` filters,
      per-site rollups and digest (shiptek-pigeonai `feat/website-site-marker`).
- [x] This site: contact + 404 intake ported from ShipRx, stamped `site: truparcel`; careers form
      sends `site=truparcel`; form ids renamed `truparcel-*`.
- [ ] Confirm the PigeonAI `site` change (shiptek-pigeonai PR #50) is deployed to production — older
      PigeonAI files TruParcel records as ShipRx.
- [x] Worker secret `PIGEONAI_INTAKE_SECRET` set (same value as the ShipRx Worker).
- [x] PigeonAI CORS allows truparcel.com (shiptek-pigeonai PR #53) — careers form can post from the browser.
- [ ] PigeonAI UI: add a Site column/filter in the Website section and Career Manager (API supports
      `site=` already).
- [ ] ShipRx site needs no change (blank `site` defaults to `shiprx`); optionally send it explicitly.

### Content & design (Todd's direction: light, results/ROI-driven, truthful, less technical)
- [x] Homepage rewrite: "Stop Overpaying for Shipping.", two equal services, Review → Improve →
      Measure, approved proof, testimonials, contact.
- [x] Flat nav: Contract Negotiation, Invoice Auditing, How It Works, Results, About, Contact. The 4
      service pages folded into 2 (`contract-negotiation`, `invoice-auditing`); old URLs 301.
- [x] One primary CTA: "Get Your Shipping Savings Review" (nav, footer, hero, process, contact form).
- [ ] Paid `/lp/*` pages still say "Get free analysis" — switch when TruParcel ads start.
- [ ] Rewrite the two service pages in the new voice (they still carry ShipRx-era copy, incl. the
      unconfirmed proof above); decide whether carrier guides and the GRI report stay.
- [ ] GRI report PDFs are ShipRx-branded — TruParcel version (Todd) or remove the downloads.
- [ ] Hero image: 4 new options generated in OpenArt (ShipRx project → TruParcel folder). Pick one,
      add it as `public/assets/images/truparcel-hero-*.webp`, swap it into `HeroSection.tsx`,
      `index.html` preload and the `/` `heroImage` in `generate-page-meta.js`.
- [ ] Imagery: check `*-why-us` and other images for trucks/boxes or ShipRx branding.
- [x] Trimmed the 4 page titles over 60 chars.
- [ ] Replace the inherited ShipRx voice/messaging docs in `docs/brand/` with TruParcel versions.

### Cleanup
- [x] Pruned ~100 MB of unreferenced images (ShipRx blog art). Kept `public/assets/pdfs` (GRI decision pending).
- [x] Trimmed ShipRx-only sections from `CLAUDE.md` (blog, CMS, newsletter, A/B history, sitemap/RSS).
- [x] Removed blog code from the Worker, page-meta generator and Vite config (and the `gray-matter` dependency).
- [x] Team photos resized from 12–16 MB PNGs to ~40 KB 800px JPGs; removed ~11 MB of unused JPG/PNG
      originals sitting next to the WebPs the pages use.
- [x] Team photo grid on `/about` stays hidden (decided 2026-12-12); photos only feed the Person schema.
