# Paid Search (Google Ads)

_Last reviewed: 2026-11-06_

## Setup
- Campaigns: **C-1 Parcel Audit**, **C-2 Rate Negotiation**.
- **Exact match only** (Oct 2026).
- **Primary conversion = form submission** (contact form or savings calculator) — not clicks or calls (Oct 2026).
- **No call asset** — removed Sept 2026 after junk calls from bots and people trying to reach UPS/FedEx.
- **No freight/LTL keywords.** Parcel/carrier/UPS/FedEx language only.

## Landing pages
Dedicated paid funnels in the repo (noindex, never linked from organic nav, each fires `lp_view` with `lp_name`):
`/lp/parcel-audit`, `/lp/rate-negotiation`, `/lp/contract-analysis`, `/lp/competitor`. Details in CLAUDE.md → Paid landing pages.

## Keyword priorities (CPCs as of mid-2026)
| Cluster | ~CPC | Campaign |
|---|---|---|
| parcel contract negotiation | $25 | C-2 |
| UPS negotiated rates | $22 | C-2 |
| parcel audit software | $21 | C-1 |
| parcel audit service(s) | $15 | C-1 |

## History & context
- ~$5K spent to date (as of Oct 2026). Partners debated cutting it; main complaint was consumer-type leads.
- James favors keeping it at a reduced budget. Josue sees ~$300/mo as worthwhile for name recognition, but wants targeting dialed in before increasing spend.
- A May 2026 audit found **zero conversion actions configured** in Google Ads. _Whether that's fixed is unconfirmed_ — see [`measurement.md`](./measurement.md).
