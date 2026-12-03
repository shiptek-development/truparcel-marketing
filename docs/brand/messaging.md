# Messaging, Claims & Proof

_Last reviewed: 2026-11-06._ How ShipRx positions itself and which claims we're allowed to make. For *how it should sound*, see [`voice.md`](./voice.md). For button text, see [`ctas.md`](./ctas.md).

## Positioning
- **Complexity-aware.** Parcel logistics is genuinely complex. We don't simplify or dismiss that — we navigate it.
- **Partner, not vendor.** Consultative, owner-level attention, aligned incentives.
- **StoryBrand 2.0: the customer is the hero, ShipRx is the guide.** Lead with the customer's problem, then the guide, then the outcome. Avoid ShipRx-as-hero phrasing ("ShipRx negotiates your…").
- **Let proof do the convincing.** Specific, reused, verified numbers — not superlatives.
- **Risk reversal, not urgency.** Performance-based fees remove the client's risk; that's the pitch.
- **Never imply the client's operation is broken.** Never use the word "re-engineering."

**Tagline (in `src/config/brand.ts`):** "The Cure for the Common Carrier"

**StoryBrand one-liner (draft, from [`storybrand/oneliner.txt`](./storybrand/oneliner.txt)):** "CEOs face frustration in finding the best carrier rates. ShipRx helps optimize carrier agreements and reduce costs with personalized consultation and software so they can enjoy significant savings and smoother carrier negotiations." — _Not yet adopted on the site; see [`storybrand/README.md`](./storybrand/README.md)._

## Approved claims
Reuse these exactly. Don't invent a new statistic for a new page — if you need one, add it to "Needs verification" below first.

| Claim | Exact wording / usage | Where it's live |
|---|---|---|
| Savings | **20–30% average, up to 40%** (descriptions: "20–30% average annual savings"). Never "up to 20–30%" or "20–40%". | Homepage hero, service pages, FAQs |
| Refunds recovered | **$1B+ recovered in refunds** | `StatsBar.tsx`, refund-auditing page |
| Audit coverage | **100% of invoices reviewed — not a sample** | Service pages, LPs |
| Speed | Free analysis in **48 hours**, no cost | Service pages, contact |
| Fee model | Performance-based · No upfront cost · No retainer · We only earn when you save | Site-wide |
| Platform | Clients get a platform that consolidates carrier invoices with analytics/reports — no product name, no invented features | — |

## Needs verification before reuse
| Claim | Where it appears | Issue |
|---|---|---|
| "$2M+ recovered in one engagement" / "$2M in first-year savings on a $7M spend" | `/lp/competitor`, case studies | Case studies load from `src/mocks/case-studies.ts`. Confirm they're real clients before reusing these figures anywhere new. |
| "2–4 week" negotiation prep phase | Listed as verified in `voice.md` | Not found in current site code (2026-11-06). Confirm before reuse. |
| "Up to 18 months" invoice lookback | `/lp/competitor`, lead-gen draft | Confirm this is our actual audit lookback. |
| "$100K in savings per month" testimonial | StoryBrand email draft 3 | No source. Don't use. |
| Competitors audit "10–20%" of invoices | StoryBrand lead-gen draft | Competitive claim with no source. |
| "Recovers thousands", CTR projections, "$5K–$50K" | Sept 2026 snippet drafts | Estimates / borrowed from competitor snippets. Not ShipRx data. |

**Savings-stat scope — open question.** The site applies 20–30% / 40% broadly. Earlier GTM work treated these as rate-negotiation results and kept them off audit/refund claims. Until decided, prefer loss-framed language or audit-specific proof (100% of invoices, $1B+ recovered) in audit copy. Tracked in [`../gtm/open-items.md`](../gtm/open-items.md).

## Contact details
Source of truth for code is `src/config/brand.ts`.
- Phone: **(844) 774-4779**
- Email: **`info@shiprx.com`** per `brand.ts`. _Conflict:_ CLAUDE.md previously listed `newsletter@shiprx.com`. Confirm which is public-facing.
- Headquarters: Minneapolis, MN. Offices: Fullerton, CA; Boise, ID.

## Vocabulary we use
GRI (general rate increase), dimensional weight, zone skipping, DAS (delivery area surcharge), parcel audit, carrier mix optimization, performance-based fees.

## Channel-specific rules
- **Paid search:** parcel/carrier/UPS/FedEx language only. **No freight/LTL keywords.** Freight is fine in organic content.
- **Blog posts:** title ≤ 51 chars (so " | ShipRx" fits); SEO title ≤ 60; meta description 140–158 chars. Primary keyword in the title, H1, first 100 words, and one H2. Link the relevant service page plus 2–3 existing posts. Full mechanics: CLAUDE.md → Content — Blog Posts / Page Metadata.
- **ShipShape newsletter (Mailchimp):** the template supplies header, banner, and footer. Content starts at the hero article and ends after Tip of the Month + subject-line suggestions.
- **Third-party forms** (directory listings, backstories, testimonials): never mention file names, paths, or "the code". Under 701 characters, direct. Flag anything unconfirmed in plain words.
- **Partner emails** (Todd, James, Mike): casual and friendly.
- **Phase 2:** no "TRU Parcel" anywhere until that test starts.
