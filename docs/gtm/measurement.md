# Measurement & Reporting

_Last reviewed: 2026-11-06. Event and tag implementation details live in CLAUDE.md._

## What we're tracking
Daily + weekly/monthly trends across four tracks: **organic/SEO**, **paid (including `/lp/*` behavior)**, **direct/referral (mailers)**, **Apollo email**.

**Core lens: engagement quality vs. traffic volume.** Fewer visits + more engagement = win. Fewer visits + less engagement = problem. Also watch UX friction (dead/rage clicks) and broken links (`/api/notify-404` fires on every 404).

## Conversion events (GTM container GTM-TBFJ6SJ4 → GA4)
| Event | Fires on |
|---|---|
| `generate_lead` | Contact form submit |
| `schedule_call_clicked` / `cta_schedule_call` trigger | "Schedule a consultation" click — **GTM trigger must match the new text** ([ctas.md](../brand/ctas.md)) |
| `cta_clicked` | Other CTAs (See My Savings family tracked by `/contact` URL) |
| `lp_view` (+ `lp_name`) | Paid landing page view |
| `talent_profile_submitted` | Careers form submit |

Also loaded via GTM: Microsoft Clarity, Apollo website tracker, RB2B, Factors.ai.

Known gap: Calendly *bookings* aren't tracked, only clicks. Fix described in CLAUDE.md → Known Issues.

## Data sources (status as of 2026-09-14 unless noted)
| Source | Gives us | Status |
|---|---|---|
| SE Ranking | Rank tracking (incl. paid keyword list), backlinks, site audits, competitor ads, AI-search visibility | Connected; keep-or-replace pending |
| Google Search Console | Real organic clicks/impressions/CTR | **Disconnected** from SE Ranking (Aug report) |
| Microsoft Clarity | Sessions, engagement, channel split, dead/rage clicks, recordings | Connected (desktop) |
| GA4 / GTM | Funnel events, attribution | Instrumented; manual pulls only |
| Google Ads | Spend, CPC, conversions | **No live connector; ~2 months missing** (Aug report). May audit found zero conversion actions. |
| Apollo tracker, RB2B, Factors.ai | Company-level visitor ID | Firing; nobody reading it |
| Cloudflare | Analytics cross-check, 404 telemetry | Connector needs reconnect |

## Agreed fix order (2026-09-14)
1. Reconnect Google Search Console in SE Ranking.
2. Verify Google Ads conversion actions are configured and importing.
3. Connect Google Ads live (Adspirer, Supermetrics, or Windsor.ai).
4. UTM/vanity URLs on every mailer batch and Apollo link.
5. Make the daily briefing a real scheduled task.
6. Optional: Cloudflare reconnect, Apollo connector once email launches, read the B2B intent stack.

Plus: update the GTM `cta_schedule_call` trigger to "Schedule a consultation" if it hasn't been.

_Progress on every step since mid-Sept is unknown — update this list as items close._

A local MongoDB collection capturing daily/weekly marketing data for historical trends was being built. _Status unknown._

## Reports (extend these, don't replace)
- **Monthly partner report** (`ShipRx-Monthly-Report-<Month>-2026.docx`): 30-second summary, paid, organic visibility, next-month plan, budget vs. plan, decisions needed.
- **SEO Performance Review**: rank tracking by keyword tier over 9+ months.
- **Measurement & Reporting Plan**: build plan for automating all of this.

These live on Josue's machine, not in the repo. Add them under `docs/gtm/reports/` if they should be versioned here.
