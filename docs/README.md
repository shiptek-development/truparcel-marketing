# ShipRx Docs

The working knowledge base for ShipRx: where we're headed, how we sound, and what marketing and sales are focused on. Technical/build docs for the website itself stay in [`CLAUDE.md`](../CLAUDE.md) and [`README.md`](../README.md).

## Layout

| Folder | What lives here | Start with |
|---|---|---|
| [`direction/`](./direction/) | Who ShipRx is, who we serve, the offer, and the **decision log** | [`company.md`](./direction/company.md), [`decisions.md`](./direction/decisions.md) |
| [`brand/`](./brand/) | Voice, messaging, approved claims, CTA strings, StoryBrand material | [`voice.md`](./brand/voice.md), [`messaging.md`](./brand/messaging.md), [`ctas.md`](./brand/ctas.md) |
| [`gtm/`](./gtm/) | Marketing + sales: current focus, each channel's playbook, measurement, open items | [`focus.md`](./gtm/focus.md), [`open-items.md`](./gtm/open-items.md) |
| [`engineering/`](./engineering/) | Older implementation notes (blog CMS, image pipeline) | — |
| [`buffer-integration.md`](./buffer-integration.md) | Buffer social-promotion integration (referenced from `public/admin2/lib/`) | — |

## Rules for keeping this useful

1. **One home per fact.** If something is already written down here, link to it — don't restate it. Brand rules live in `brand/`; CLAUDE.md points here rather than repeating them.
2. **Decisions go in the log.** Any choice we'd be annoyed to re-argue — a channel call, a copy rule, a budget, a positioning shift — gets a dated entry in [`direction/decisions.md`](./direction/decisions.md) with the *why*. Then update the doc it affects.
3. **Mark what's unverified.** Never write a number, customer result, date, or approval as fact unless it's confirmed. Use *Unverified* / *Proposed* labels, and track the question in [`gtm/open-items.md`](./gtm/open-items.md).
4. **Status goes stale.** Anything with a status ("live", "pending", "approved") should carry the date it was last confirmed.
5. **Change docs in the same PR as the change.** Copy change → update `brand/`. Channel change → update `gtm/` + the decision log.
