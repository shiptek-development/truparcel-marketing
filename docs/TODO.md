# TruParcel — things to do or decide

Working list for the TruParcel site. Work through as time permits; check items off in the PR that
does them, and add new ones as they come up. Hard rules (noindex, own analytics, never deploy over
ShipRx) are in `CLAUDE.md`.

_Started 2026-12-02._

## Decide

- [ ] **Button / link contrast.** White text on TruParcel Blue `#0F9ED9` is ~3:1; the brand guide
      allows it only for large bold text, and blue as small text on white fails too. Options: a
      darker blue for buttons + small text, or larger/bolder button labels. Fold into the copy pass.
- [ ] **Savings calculator** — left out for now. Bring back? (It posts to PigeonAI, so it would
      need the site marker below.)
- [ ] **Contact email shown on the site** is `info@shiprx.com`, which reveals the ShipRx link.
      Keep it, or set up a TruParcel address that forwards to the same inbox?
- [ ] **Social profiles** — none linked yet (`brand.ts`). Create TruParcel ones, or stay without?
- [ ] **Proof on the site** — the guide only allows verified results. Confirm the 20–30% / $1B+ /
      100% stats, client logo strip, testimonials and case studies are approved for TruParcel.
- [ ] **Which ShipRx changes to bring over** since the snapshot (`b1cf148` → `b2ce44b`):
      website-intake (contact/404/calculator → PigeonAI), 404 digest instead of per-hit emails,
      `/report/gri/latest` link, `/meet-now` → Calendly, Pages-preview cleanup CI.
- [ ] **Alternate logo** Todd mentioned — revisit later; using the original for now.

## Do

### Launch / infrastructure
- [ ] Move the domain to Cloudflare, then replace the `truparcel.com` placeholder (5 places — see
      `CLAUDE.md` hard rule 4).
- [ ] Search Console: add a **domain property** verified by DNS (expect mostly "Excluded by noindex").
- [ ] GA4: create the TruParcel property and add its tag inside GTM `GTM-5ZF2M3V9`.
- [ ] Clarity: create a TruParcel project; set repo variable `VITE_CLARITY_ID`.
- [ ] Cloudflare/GitHub setup: Worker secrets `POSTMARK_SERVER_TOKEN`, `POSTMARK_INTERNAL_EMAILS`;
      repo secrets `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`; then `DEPLOY_ENABLED=true`.
- [ ] First deploy to the `*.workers.dev` preview; check live that every response has
      `X-Robots-Tag: noindex` and the contact form reaches the ShipRx inboxes.
- [ ] Postmark: add `{{siteBrand}}` to the `InternalContactForm` template subject so TruParcel
      leads are distinguishable (the Worker already sends it).

### Lead tracking in PigeonAI
- [ ] Add a `site` field (`shiprx` | `truparcel`, default `shiprx`) to PigeonAI website-intake
      (contact submissions, calculator sessions, 404s, link hits) and careers applications; show it
      in the Website section and weekly digest.
- [ ] Send `site` from both marketing sites (ShipRx worker + this one), including the careers form
      that posts straight to PigeonAI.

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
