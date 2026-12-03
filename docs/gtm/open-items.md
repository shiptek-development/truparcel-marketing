# Open Items

_Last reviewed: 2026-11-06._ Questions to answer and things to verify. When one closes, delete it here and — if it was a decision — log it in [`../direction/decisions.md`](../direction/decisions.md).

## Needs a decision
- [ ] **Duplicate blog slug.** `content/blog/2026-08-08-how-to-negotiate-shipping-rates-with-ups-fedex.md` and `2026-09-07-how-to-negotiate-shipping-rates-with-ups-fedex.md` both map to `/blog/how-to-negotiate-shipping-rates-with-ups-fedex`. One is shadowed, and sitemap/page-meta/feed likely carry duplicates. Pick one, remove the other. Stale branches `cms/posts/2026-08-15-…` and `cms/posts/2026-09-07-…` can be cleaned up too.
- [ ] **Public contact email.** `src/config/brand.ts` (and most of the site) uses `info@shiprx.com`; old CLAUDE.md said `newsletter@shiprx.com`. Which is right? Also check `a@`, `b@`, `mike@shiprx.com` strings in `src` (placeholders?).
- [ ] **Savings-stat scope.** Can audit/refund copy carry "20–30% average, up to 40%", or is that negotiation-only? ([messaging.md](../brand/messaging.md))
- [ ] **Old-wording CTAs.** Update `ProcessSection` ("Start Your Free Analysis") and the blog sidebar ("Request Free Analysis") to the See My Savings family? ([ctas.md](../brand/ctas.md))
- [ ] **Merge pillars 3–8?** Six evergreen posts are waiting on review. ([seo-content.md](./seo-content.md))
- [ ] **Paid budget.** Did partners approve, and how much? ([focus.md](./focus.md))
- [ ] **SE Ranking:** keep or replace?
- [ ] **StoryBrand one-liner:** adopt, revise, or drop? ([storybrand/](../brand/storybrand/))

## Needs verification
- [ ] GTM `cta_schedule_call` trigger updated to "Schedule a consultation"? If not, that CTA hasn't tracked since 2026-08-17.
- [ ] Are the case studies real? They load from `src/mocks/case-studies.ts`, and their figures ($2M on $7M spend, etc.) are reused on `/lp/competitor`.
- [ ] "Up to 18 months" audit lookback and "2–4 week" negotiation prep — accurate?
- [ ] "$2M+ recovered per engagement" — source?
- [ ] Google Ads conversion actions configured and importing?
- [ ] Search Console reconnected in SE Ranking?
- [ ] Live Google Ads data connection?
- [ ] Stat cards showing incorrect values — still an issue?
- [ ] Sept postcard drop — responses correlated? Results?
- [ ] Apollo outreach launched?
- [ ] Reporting automated as a scheduled task?
- [ ] Analytics/conversion tracking audit ("Session 1") finished?
- [ ] Paid ads strategy ("Session 3") — done, or superseded by the Oct decisions?
- [ ] Names: is "Jim" (merges content PRs) James Matthews? "Britney" or "Brittany"?

## Doc debt
- [ ] `README.md` lists `draft` as a required blog frontmatter field — CLAUDE.md says that field does nothing. Fix README.
- [ ] `README.md` says hosting is Cloudflare Pages; it's Cloudflare Workers + Assets.
- [ ] `docs/engineering/blog-cms-notes.md` predates `/admin2` and lists a `draft` field — outdated.
- [ ] The ShipRx change log (rationale for the Aug 2026 CTA changes) lives on Josue's machine — pull the relevant entries into the decision log.

## Resolved 2026-11-06
- Stale-JS-chunk crash fix shipped (`ChunkErrorBoundary.tsx`, `lib/chunkReload.ts`).
- "DataRx" testimonial removed.
- Hosting confirmed: Cloudflare Workers + Assets.
- `/parcel-rate-negotiation` 301s to `/services/rate-negotiation`.
