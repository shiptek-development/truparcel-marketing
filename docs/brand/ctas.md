# CTA Text Standards

CTA button and link text must be **exactly consistent** across the site. GTM conversion tracking matches on exact text — one capital letter difference creates a second trigger and splits conversion data.

## Canonical strings (copy exactly)

| CTA | Canonical text | Where used |
|-----|---------------|------------|
| Calendly / strategy call button | `Schedule a consultation` | All pages — sentence case, lowercase "c" |
| Nav bar primary CTA | `See My Savings` | NavBar desktop + mobile |
| Footer CTA | `See My Savings` | Footer |
| Contact form heading | `See your savings` | ContactForm heading (above the fields) |
| Contact form submit | `See my savings` | ContactForm button |
| Page-level CTA (contextual) | Varies by page context — always lowercase after first word | ProcessSection, blog, calculator, etc. |

## Rules

- **"Schedule a consultation"** — always lowercase "c". Never "Schedule a Consultation". This is the Calendly link on every page. Changed from "Schedule a call" on 2026-08-17 ([decision log](../direction/decisions.md)).
- **"See My Savings"** (nav/footer) / **"See your savings"** (form heading) / **"See my savings"** (form submit) — this StoryBrand-informed family replaced "Free Analysis" / "Request Free Analysis" / "Request your free analysis" / "Request free analysis" on 2026-08-30, to name the visitor's payoff (seeing their savings) rather than the internal process (requesting an analysis). Nav/footer keep Title Case per the existing convention for short badge-style CTAs; the form heading and submit button use sentence case. Do not re-introduce "Free Analysis" wording in these four spots.
- **Sentence case everywhere** — capitalize only the first word and proper nouns. The nav/footer "See My Savings" badge is the one pre-existing exception.
- **Before adding a new CTA**, check this table. If it's a variant of an existing CTA, use the exact canonical string.

## GTM tracking implications

- The `cta_schedule_call` trigger previously matched `Click Text contains "Schedule a call"` (case-sensitive). Since the 2026-08-17 copy change it must match `Click Text contains "Schedule a consultation"` — **an external GTM console change, not something a deploy handles.** Until that's done, conversions on this CTA aren't tracked. _Status unknown — see [open items](../gtm/open-items.md)._
- The "See My Savings" family is tracked by `Click URL contains /contact`, not text, so the 2026-08-30 rename needed no GTM change.
- The form submit fires `generate_lead` via dataLayer; its button text doesn't affect tracking.

## Not yet updated
As of 2026-08-30, `ProcessSection.tsx`'s homepage bottom CTA ("Start Your Free Analysis") and the blog post sidebar CTA ("Request Free Analysis") still use the old wording. They're page-level contextual CTAs (allowed to vary) and tracked by URL, so nothing is broken — but they're inconsistent with "See My Savings". Pending a decision.
