# Company, Customer & Offer

_Last reviewed: 2026-11-06_

## What ShipRx does
Parcel shipping optimization for businesses with meaningful parcel spend. Four service lines, each with a page on the site:

| Service | Page |
|---|---|
| Refund auditing (parcel audit, billing-error recovery) | `/services/refund-auditing` |
| Contract analysis | `/services/contract-analysis` |
| Rate negotiation | `/services/rate-negotiation` |
| Shipping strategy | `/services/shipping-strategy` |

## Who we serve (ICP)
- Businesses spending **$500K+ per year on parcel shipping**.
- Decision-makers, not consumers. (Consumer-type leads have been the main complaint about paid search — see [`../gtm/paid-search.md`](../gtm/paid-search.md).)
- International shippers are served, but aren't the primary focus.

## Business model
- **Performance-based:** fees are tied entirely to savings generated. No upfront cost, no retainer.
- Typically a **3-year partnership**.

## Client platform
ShipRx is not service-only. Clients log into a software platform that consolidates carrier invoices and produces analytics/reports — the same system used to run audits. (Confirmed by Josue 2026-08-17; also reflected in homepage testimonials.)
- No product name or feature list is documented. Don't invent one in copy.
- The marketing site has no `/platform` or `/login` page — a possible future page.
- Internally the platform is **ShipTek / PigeonAI** (Kotlin + MongoDB). Marketing touchpoints: the savings calculator and careers form post to it, and its `outreach-manager` module will track Apollo outreach.

## Locations
Headquarters: Minneapolis, MN. Additional offices: Fullerton, CA and Boise, ID.

## Leadership
| Name | Role |
|---|---|
| James Matthews | EVP Operations, co-founder (~30 years in the industry) |
| Mike Hooghkirk | EVP Sales, co-founder |
| Todd Wallin | EVP Finance |
| Josue Tello | VP Product & Engineering; owns marketing/GTM execution |

Content contributors referenced in past work: **Jim** (reviews/merges content PRs) and **Britney** (content). See [`../gtm/open-items.md`](../gtm/open-items.md) for unresolved naming questions.

## Brand name
The brand name is ShipRx. A **Phase 2 A/B test of ShipRx vs. TRU Parcel** is planned (see [decision log](./decisions.md)). Until it starts, don't put "TRU Parcel" in copy or code, and keep brand values in the brand config rather than hardcoded (see CLAUDE.md → Brand Config).
