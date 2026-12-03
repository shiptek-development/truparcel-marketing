# SEO & Content

_Last reviewed: 2026-11-06. Technical SEO mechanics (page-meta generation, crawl links, H1 strategy, sitemap) live in CLAUDE.md — this page is strategy and pipeline._

## Strategy
The blog has ~200 posts, almost all timely carrier news, and almost no evergreen "what is / how to" pages — so it doesn't rank for durable searches in our space. The fix is **one comprehensive pillar page per keyword cluster**, ~1 post/week, each feeding a service page.

Off-site: review-site listings and backlinks (G2-type) are the top proposed channel — see [`focus.md`](./focus.md).

## Evergreen pillar pipeline
Volumes are US, SE Ranking, June 2026. Status checked against local `master` on 2026-11-06.

| # | Pillar | Primary keyword(s) | Feeds | Status |
|---|---|---|---|---|
| 1 | UPS & FedEx late delivery refunds | ups late delivery refund (480), ups guaranteed service refund (390) | refund-auditing | **Live** — `2026-07-13-how-to-get-a-ups-late-delivery-refund` |
| 2 | Dimensional weight explained | dimensional weight (880) | refund-auditing, shipping-strategy | **Live** — `2026-07-20-what-is-dimensional-weight` |
| 3 | How to read your UPS invoice | ups invoice (5,400, hard) | refund-auditing | Unmerged — `cms/posts/2026-07-27-how-to-read-your-ups-invoice` |
| 4 | UPS & FedEx surcharges glossary | fedex surcharges, additional handling, DAS… | refund-auditing, contract-analysis | Unmerged — `cms/posts/2026-08-03-ups-fedex-surcharges-glossary` |
| 5 | How fuel surcharges work | fuel surcharge (810) | contract-analysis | Unmerged — `cms/posts/2026-08-10-how-fuel-surcharges-work` |
| 6 | UPS shipping zones explained | ups zone chart (590) | shipping-strategy | Unmerged — `cms/posts/2026-08-17-ups-shipping-zones-explained` |
| 7 | What is a parcel audit | parcel audit (170), small parcel audit | refund-auditing | Unmerged — `cms/posts/2026-08-24-what-is-a-parcel-audit` |
| 8 | What is a GRI | general rate increase | gri-report, contract-analysis | Unmerged — `cms/posts/2026-08-31-what-is-a-general-rate-increase` |
| 9 | How to negotiate shipping rates with UPS/FedEx | low volume; qualification value | rate-negotiation | **Live, but duplicated** — two files share one slug (see [open items](./open-items.md)) |

Pillars 3–8 have past `date` values, so each goes live the moment its PR merges.

**Backlog:** Freight (LTL) audit (organic only); peak-season surcharge calendar (best timed for Q3).

## Facts to recheck before reuse
**Carrier guarantees (verified 2026-07-05):** UPS and FedEx Ground are **not** covered by current service guarantees. UPS: Next Day Air family + 2nd Day Air A.M. + select international. FedEx Money-Back Guarantee: First/Priority/Standard Overnight + 2Day A.M. (from Jan 13, 2026) and select international priority (Feb 12, 2026). Recheck — carriers change these.

## Snippet rewrites for ranked-but-zero-click pages (drafted 2026-09-23 — not shippable as written)
Titles/descriptions for static routes live in `STATIC_META` in `scripts/generate-page-meta.js` (also update the page component's inline `<title>`). Monitor in Search Console for 2–4 weeks after shipping.

| Page | Ranking | Draft title | Draft meta | Problems |
|---|---|---|---|---|
| `/services/refund-auditing` | ~20 for "parcel audit" | Recover Hidden Parcel Shipping Overcharges | Your carrier invoices contain billing errors you don't know about. ShipRx's automated audit finds them and recovers thousands in refunds—no effort required. | "recovers thousands" and "no effort required" are unverified; ShipRx is the subject. |
| `/services/rate-negotiation` | ~8 for "ups freight contract negotiations" | Negotiate UPS Freight Rates & Lower Your Shipping Costs | Your current UPS rates are likely too high. ShipRx negotiates better freight contracts, securing rate reductions and removing unnecessary surcharges to maximize savings. | ShipRx-as-hero; "freight" is fine organically but must not reach paid keywords. |

The third draft (`/parcel-rate-negotiation/`) is dropped — that URL 301s to `/services/rate-negotiation`.

## Images
OpenArt is the image tool. Default to a cheap model (nano-banana-2-lite or byte-plus-seedream-4-5) at 1K. Check cost before generating and balance before batches. Avoid gpt-image-2 unless specifically wanted (then 1K + "medium" quality, never "auto"). Images go in `public/img/`, kebab-case.
