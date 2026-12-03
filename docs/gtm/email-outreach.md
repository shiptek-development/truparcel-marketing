# Email Outreach (Apollo) & Newsletter

_Last reviewed: 2026-11-06_

## Outbound — Apollo.io
- Planned channel for cold outreach. **Not confirmed launched.**
- Pipeline: Apollo CSV export → Google address validation → PigeonAI `outreach-manager` module (CRM-style touch log with dedup and time-based suppression).
- Every link in an outreach email gets UTM tags (see [`measurement.md`](./measurement.md)).
- Sequence drafts in [`../brand/storybrand/`](../brand/storybrand/) are a starting structure only — they break several brand rules and need rewriting first.

## Newsletter — ShipShape (Mailchimp)
- Built in the admin at `/admin2/newsletter.html`; technical docs in CLAUDE.md → Newsletter and `public/admin2/lib/NEWSLETTER.md`.
- Content rules: the template supplies header, banner, and footer. Generated content starts at the hero article and ends after Tip of the Month + subject-line suggestions.
- A Mailchimp popup signup runs site-wide.
