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
- [ ] **Proof on the site** — the guide only allows verified results. Confirm the 20–30% / $1B+ /
      100% stats, client logo strip, testimonials and case studies are approved for TruParcel.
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
- [ ] Cloudflare/GitHub setup: repo secrets `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID` (token must
      cover the truparcel.com zone for custom domains); then `DEPLOY_ENABLED=true`. After the first deploy,
      Worker secrets `POSTMARK_SERVER_TOKEN` and `PIGEONAI_INTAKE_SECRET` (recipients are a var, not a secret).
- [ ] First deploy; check live on truparcel.com that every response has
      `X-Robots-Tag: noindex` and the contact form reaches the ShipRx inboxes.
- [ ] Postmark: add `{{siteBrand}}` to the `InternalContactForm` template subject so TruParcel
      leads are distinguishable (the Worker already sends it).

### Lead tracking in PigeonAI
- [x] PigeonAI: `site` field on website-intake records + careers applications, `site=` filters,
      per-site rollups and digest (shiptek-pigeonai `feat/website-site-marker`).
- [x] This site: contact + 404 intake ported from ShipRx, stamped `site: truparcel`; careers form
      sends `site=truparcel`; form ids renamed `truparcel-*`.
- [ ] Merge + deploy the PigeonAI change **before** TruParcel goes live (older PigeonAI files
      TruParcel records as ShipRx).
- [ ] Set Worker secret `PIGEONAI_INTAKE_SECRET` (same value as the ShipRx Worker).
- [ ] PigeonAI CORS: add the real TruParcel domain (+ `www`, + the workers.dev preview) to
      `ApplicationSecurity.createCorsConfiguration()` — until then the careers form, which posts
      from the browser, is blocked. (Contact + 404s go server-to-server and are unaffected.)
- [ ] PigeonAI UI: add a Site column/filter in the Website section and Career Manager (API supports
      `site=` already).
- [ ] ShipRx site needs no change (blank `site` defaults to `shiprx`); optionally send it explicitly.

### Content & design (Todd's direction: light, results/ROI-driven, truthful, less technical)
- [ ] Homepage rewrite first: lead with the savings result, then the two core services with equal
      weight (Contract Negotiation, Invoice Auditing), then Review → Improve → Measure, proof, CTA.
- [ ] Simplify navigation per the guide: Home, Contract Negotiation, Invoice Auditing, How It Works,
      Results, About, Contact.
- [ ] Pick one primary CTA and use it everywhere (guide: "Get Your Shipping Savings Review").
- [ ] Rewrite service pages to match; decide whether carrier guides and the GRI report stay.
- [ ] GRI report PDFs are ShipRx-branded — TruParcel version (Todd) or remove the downloads.
- [ ] Imagery: guide says avoid trucks/boxes/tracking visuals — review the hero (conveyor + boxes)
      and check `*-why-us` and other images for ShipRx branding.
- [ ] Trim the 4 page titles over 60 chars (`npm run page-meta` lists them).
- [ ] Replace the inherited ShipRx voice/messaging docs in `docs/brand/` with TruParcel versions.

### Cleanup
- [ ] Prune unused images in `public/img` (~93 MB, mostly from the ShipRx blog).
- [ ] Trim ShipRx-only sections from `CLAUDE.md` (blog, CMS, newsletter, A/B history).
- [ ] Remove blog-only fields left in `worker/index.ts` (`relatedPosts`, `olderPost`, `newerPost`).
