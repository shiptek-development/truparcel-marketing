# Decision Log

Newest first. Settled decisions aren't re-argued unless new information shows up — if it does, add a new entry that supersedes the old one rather than editing history.

**Entry format**
```
## YYYY-MM-DD — Short title
- **Decision:** what we chose
- **Why:** the reasoning
- **Status:** Decided | Proposed | Superseded by <date>
- **Affects:** docs/code that reflect it
```
Use a month (e.g. `2026-10`) when the exact day isn't known.

---

## 2026-12-12 — TruParcel homepage, nav and CTA follow Todd's brand guide
- **Decision:** Homepage leads with "Stop Overpaying for Shipping." and gives the two core services equal weight
  (Contract Negotiation, Invoice Auditing), then Review → Improve → Measure, approved proof, testimonials and contact.
  Nav is flat: Contract Negotiation, Invoice Auditing, How It Works, Results, About, Contact. The four ShipRx service
  pages fold into two (`/services/contract-negotiation`, `/services/invoice-auditing`); old URLs 301. One primary
  CTA site-wide: "Get Your Shipping Savings Review".
- **Approved proof (Josue, 2026-12-12):** 20–30% average / up to 40%; no upfront cost / 100% performance-based;
  the three homepage testimonials; the client logo ticker. Not approved yet: "$1B+ recovered", "48-hour" turnaround.
- **Why:** `docs/brand/TruParcel_Brand_Standards.pdf` §06–07 — lead with the financial result, plain language,
  simple nav, one CTA, only verified proof.
- **Status:** Decided
- **Affects:** `src/pages/home/*`, `NavBar.tsx`, `Footer.tsx`, `ContactForm.tsx`, `StatsBar.tsx`, `src/router/config.tsx`,
  `public/_redirects`, `scripts/generate-page-meta.js`, [`../brand/ctas.md`](../brand/ctas.md)

## 2026-11-06 — Docs live in the repo
- **Decision:** Brand, direction, and GTM knowledge lives in `docs/` in this repo. `VOICE.md`, `storybrand artifacts/`, and `memory/` moved into it. CLAUDE.md points to `docs/brand/` instead of duplicating voice and CTA rules.
- **Why:** One source of truth, versioned with the site, reviewable in PRs.
- **Status:** Decided
- **Affects:** `docs/`, `CLAUDE.md`, `.junie/guidelines.md`

## 2026-10 — Recommended channel priority to partners
- **Decision:** (1) ~$300/mo on review-site listings/backlinks (G2-type) — SEO first; (2) postcard + email campaigns; (3) Google Ads if partners want the budget. Total paid range proposed at **$200–1,000/mo**.
- **Why:** Partners questioned the ~$5K Google Ads spend, which mostly produced consumer-type leads. Direct mail has historically produced inbound calls and some large closed deals. Josue sees ~$300/mo of paid as worthwhile for name recognition once targeting is dialed in.
- **Status:** **Proposed** — partner approval and budget not confirmed.
- **Affects:** [`../gtm/focus.md`](../gtm/focus.md)

## 2026-10 — Google Ads: exact match only
- **Decision:** All Google Ads keywords run exact match.
- **Why:** _Not recorded — likely tied to the consumer-lead complaint. Confirm and fill in._
- **Status:** Decided
- **Affects:** [`../gtm/paid-search.md`](../gtm/paid-search.md)

## 2026-10 — Google Ads primary conversion = form submissions
- **Decision:** The primary conversion is an actual form submission (contact form or savings calculator), not clicks or calls.
- **Why:** Submissions are the funnel signal we're trying to prove (see 2026-07-05). _Fuller reasoning not recorded._
- **Status:** Decided
- **Affects:** [`../gtm/paid-search.md`](../gtm/paid-search.md), [`../gtm/measurement.md`](../gtm/measurement.md)

## 2026-09-14 — Measurement fix order
- **Decision:** Fix in this order: reconnect Search Console in SE Ranking → verify Google Ads conversion actions → live Google Ads data connection → UTM/vanity URLs on every mailer batch and Apollo link → make the daily briefing a scheduled task → optional extras.
- **Why:** Can't judge any channel until the data underneath is trustworthy.
- **Status:** Decided; progress since mid-Sept unknown.
- **Affects:** [`../gtm/measurement.md`](../gtm/measurement.md)

## 2026-09 — Removed the Google Ads call asset
- **Decision:** Remove the call extension from Google Ads.
- **Why:** Junk calls from bots and people trying to reach UPS/FedEx customer service.
- **Status:** Decided
- **Affects:** [`../gtm/paid-search.md`](../gtm/paid-search.md)

## 2026-08-30 — "See My Savings" CTA family
- **Decision:** Replace "Free Analysis" / "Request free analysis" with "See My Savings" (nav/footer), "See your savings" (form heading), "See my savings" (form submit).
- **Why:** StoryBrand — name the visitor's payoff (seeing their savings), not our internal process.
- **Status:** Decided. Two page-level CTAs still use old wording — see open items.
- **Affects:** [`../brand/ctas.md`](../brand/ctas.md)

## 2026-08-17 — "Schedule a consultation" replaces "Schedule a call"
- **Decision:** The Calendly CTA reads "Schedule a consultation" (lowercase c) everywhere.
- **Why:** _Recorded in the ShipRx change log, which isn't in this repo yet — copy the rationale here._
- **Status:** Decided. Requires a manual GTM trigger update — status unknown.
- **Affects:** [`../brand/ctas.md`](../brand/ctas.md)

## 2026-08-17 — The client platform can be referenced in copy
- **Decision:** Copy may say clients get a platform that consolidates invoices and reports on them.
- **Why:** It's real (confirmed by Josue) and differentiates from service-only firms.
- **Status:** Decided. No product name or feature list may be invented.
- **Affects:** [`company.md`](./company.md), [`../brand/messaging.md`](../brand/messaging.md)

## 2026-07-05 — Prove the funnel first; audit intent leads
- **Decision:** Near-term goal is proving the site converts at all (it had zero conversions; even an unqualified lead counts as validation). Audit-intent content and offers lead; negotiation follows once the funnel is proven. Broad informational content runs in parallel.
- **Why:** _Reasoning for audit-first not recorded — fill in._
- **Status:** Decided
- **Affects:** [`../gtm/focus.md`](../gtm/focus.md), [`../gtm/seo-content.md`](../gtm/seo-content.md)

## 2026-06 (approx.) — Evergreen pillar content strategy
- **Decision:** Build one comprehensive evergreen pillar page per keyword cluster (~1 post/week), alongside the existing carrier-news posts.
- **Why:** ~200 posts are almost all timely news; nothing ranks for durable "what is / how to" searches in our space.
- **Status:** Decided
- **Affects:** [`../gtm/seo-content.md`](../gtm/seo-content.md)

## 2026-05-14 — Phase 1 A/B test: v2 design wins
- **Decision:** The new design and content voice (v2) became the primary site.
- **Why:** Won the VWO-managed split test against the original design.
- **Status:** Decided. **Phase 2** (ShipRx vs. TRU Parcel brand name) is planned, not started.
- **Affects:** CLAUDE.md → A/B Test History, Brand Config

## Undated — No freight/LTL keywords in paid search
- **Decision:** Paid search uses parcel/carrier/UPS/FedEx language only. Freight/LTL is fine in organic content.
- **Why:** _Not recorded — fill in._
- **Status:** Decided
- **Affects:** [`../gtm/paid-search.md`](../gtm/paid-search.md), [`../brand/messaging.md`](../brand/messaging.md)
