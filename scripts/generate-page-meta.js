/**
 * generate-page-meta.js
 *
 * Generates worker/page-meta.json — a path → { title, description } manifest
 * the Worker uses to rewrite the SPA's pre-hydration <title>, <meta name=
 * "description">, <meta property="og:title">, and <meta property="og:description">
 * per-request. Without this, every URL serves index.html's homepage metadata,
 * which crawlers flag as duplicate titles AND duplicate descriptions.
 *
 * Sources:
 *   - STATIC_META below for known routes. Must be kept in sync with each
 *     page component's intended title/description.
 *   - content/blog/*.md frontmatter for blog posts.
 *
 * Length rules (applied at generation time so the worker bundle is final):
 *   - Title: target ≤ 60 chars (Google SERP cutoff). If `body + " | TruParcel"`
 *     would exceed 60, the brand suffix is dropped. Static titles longer than
 *     60 chars at source are flagged in the log but shipped as-is — the
 *     editor should rewrite them.
 *   - Description: target ≤ 158 chars. Anything longer is trimmed at the
 *     last word boundary before 158.
 *
 * Runs automatically before `npm run build` (see "prebuild" in package.json).
 * Manual: `npm run page-meta`.
 */

import { existsSync } from 'node:fs';
import matter from 'gray-matter';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
const BLOG_DIR = join(ROOT, 'content/blog');
const OUTPUT = join(ROOT, 'worker/page-meta.json');

const BRAND_SUFFIX = ' | TruParcel';
const TITLE_MAX = 60;
const DESC_MAX = 158;

// ─── Schema.org helpers ───────────────────────────────────────────────────
// The Organization itself is defined in worker/index.ts (the worker owns the
// always-present part of the @graph). Per-page schemas reference the org via
// @id so they can cross-reference without duplicating data.
const ORG_ID = 'https://truparcel.com/#organization';
const SITE_URL = 'https://truparcel.com';

function pageRef(path, name, extraType = 'WebPage', extra = {}) {
  return {
    '@type': extraType,
    '@id': `${SITE_URL}${path}#webpage`,
    url: `${SITE_URL}${path}`,
    name,
    isPartOf: { '@id': ORG_ID },
    ...extra,
  };
}

function breadcrumbs(items) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      ...(item.url ? { item: `${SITE_URL}${item.url}` } : {}),
    })),
  };
}

function service(path, name, serviceType, description) {
  return {
    '@type': 'Service',
    '@id': `${SITE_URL}${path}#service`,
    name,
    serviceType,
    description,
    provider: { '@id': ORG_ID },
    areaServed: { '@type': 'Country', name: 'United States' },
    url: `${SITE_URL}${path}`,
  };
}

function faqSchema(questions) {
  return {
    '@type': 'FAQPage',
    mainEntity: questions.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };
}

// Static routes — these are the *body* titles (no brand suffix). Suffix is
// appended below only when it fits within TITLE_MAX. Keep aligned with the
// inline <title> tags in src/pages/*/page.tsx where they exist.
// `schema` is the page-type-specific JSON-LD; the worker prepends the org
// schema and wraps everything in { @context, @graph: […] }.
const STATIC_META = {
  '/': {
    title: 'Parcel Audit & Carrier Contract Negotiation',
    h1: 'Your Parcel Spend Is More Negotiable Than You Think.',
    description:
      "Parcel contracts are complex, and carriers negotiate them daily. TruParcel equips you with benchmarks, audits, and a clear plan so you save 20–30% on average.",
    heroImage: '/assets/images/truparcel-hero-sorting-lines-002-26.webp',
    // No page-specific schema needed — the Organization on the homepage is sufficient.
  },
  '/about': {
    title: 'About TruParcel — The Team Behind the Savings',
    h1: 'Empowering Shippers with Data-Driven Clarity',
    description:
      "Meet the TruParcel team. We've helped businesses save 20-30% on parcel shipping through carrier audits, contract analysis, and negotiation.",
    schema: {
      '@type': 'AboutPage',
      '@id': `${SITE_URL}/about#webpage`,
      url: `${SITE_URL}/about`,
      name: 'About TruParcel',
      isPartOf: { '@id': ORG_ID },
      mainEntity: {
        '@type': 'ItemList',
        name: 'Leadership Team',
        itemListElement: [
          {
            '@type': 'Person',
            name: 'James Matthews',
            jobTitle: 'EVP of Operations',
            image: `${SITE_URL}/assets/team-james-matthews.png`,
            worksFor: { '@id': ORG_ID },
            description: 'James leads the operational side of TruParcel with 30+ years of parcel and supply chain expertise.',
          },
          {
            '@type': 'Person',
            name: 'Mike Hooghkirk',
            jobTitle: 'EVP of Sales',
            image: `${SITE_URL}/assets/team-mike-hooghkirk.png`,
            worksFor: { '@id': ORG_ID },
            description: 'Mike co-founded TruParcel to bring elite logistics expertise to businesses of all sizes.',
          },
          {
            '@type': 'Person',
            name: 'Todd Wallin',
            jobTitle: 'EVP of Finance',
            image: `${SITE_URL}/assets/team-todd-wallin.png`,
            worksFor: { '@id': ORG_ID },
            description: 'Todd brings 20+ years of business ownership and international sourcing experience to TruParcel.',
          },
          {
            '@type': 'Person',
            name: 'Josue Tello',
            jobTitle: 'VP of Product & Engineering',
            image: `${SITE_URL}/assets/team-josue-tello.png`,
            worksFor: { '@id': ORG_ID },
            description: 'Josue leads the technology and platform strategy that scales TruParcel audit capabilities.',
          },
        ],
      },
    },
  },
  '/careers': {
    title: 'Careers & Culture | Join the Team at TruParcel',
    h1: 'Building the Future of Parcel & Logistics Optimization',
    description:
      "Discover career opportunities at TruParcel. We're continuously building a world-class team across data analytics, logistics, engineering, and client success.",
    schema: {
      '@type': 'WebPage',
      '@id': `${SITE_URL}/careers#webpage`,
      url: `${SITE_URL}/careers`,
      name: 'Careers at TruParcel',
      isPartOf: { '@id': ORG_ID },
    },
  },
  '/contact': {
    title: 'Contact TruParcel — Schedule a Free Spend Analysis',
    h1: 'Get in Touch with Our Logistics Experts',
    description:
      'Get in touch with TruParcel. Schedule a free parcel spend analysis and we get back within one business day. No commitment, no upfront cost.',
    schema: pageRef('/contact', 'Contact TruParcel', 'ContactPage', {
      mainEntity: { '@id': ORG_ID },
    }),
  },
  '/privacy': {
    title: 'Privacy Policy — TruParcel Data Protection',
    h1: 'Privacy Policy',
    description:
      "TruParcel's privacy policy describing how we collect, use, and safeguard your information.",
    schema: pageRef('/privacy', 'Privacy Policy'),
  },
  '/services/refund-auditing': {
    title: 'Recover Hidden Parcel Shipping Overcharges',
    h1: "Recover What's Yours with Automated Parcel Audits",
    description:
      "Carrier invoices hide billing errors and missed refunds. TruParcel gives you visibility into every UPS, FedEx & USPS charge so you recover what you're owed.",
    heroImage: '/assets/images/refund-auditing-hero.webp',
    schema: [
      service(
        '/services/refund-auditing',
        'Parcel Audit & Refund Recovery',
        'Parcel Refund Recovery',
        "Audits UPS, FedEx, USPS, and DHL invoices to identify and file refunds for late deliveries, billing errors, and invalid surcharges. Performance-based fee — clients pay only from recovered refunds.",
      ),
      faqSchema([
        { q: 'What is a parcel audit service?', a: 'A parcel audit service systematically reviews carrier invoices on your behalf to identify billing errors, service failures, and overcharges — then files refund claims with the carrier to recover what you\'re owed. Carriers process millions of shipments daily; errors are routine and most go unclaimed because they\'re buried in invoice detail that no one reviews. A parcel audit service closes that gap.' },
        { q: 'What is small parcel auditing software?', a: '"Small parcel" is a logistics industry term for individual packages shipped through carriers like UPS, FedEx, USPS, and DHL — it has nothing to do with company size or the dimensions of the packages themselves. Small parcel auditing software automates the review of these carrier invoices, checking every charge against your contracted rates and filing refund claims automatically when errors are found.' },
        { q: 'How much does a parcel audit cost?', a: 'TruParcel operates on a 100% performance-based fee structure. We earn a percentage of the refunds we recover for you — there is no upfront cost, no retainer, and no minimum commitment. If we don\'t recover anything, you don\'t pay anything. Our incentives are entirely aligned with yours.' },
        { q: 'How long does it take to see results?', a: 'Most clients receive their first analysis within 48 hours of connecting their carrier accounts. The integration is straightforward — it takes minutes to set up, requires no changes to how you ship, and doesn\'t require IT involvement for most configurations. Refund claims begin filing automatically from there.' },
        { q: 'We already use a parcel audit company — why would we switch?', a: 'That\'s a fair question and one we hear often. Many of our clients came from other audit companies. The most common reasons for switching: the previous provider was only reviewing a sample of invoices, recovery was declining without explanation, or they wanted a more consultative relationship beyond just refund processing. We\'re happy to do a side-by-side comparison — one call is usually enough to tell you whether it\'s worth exploring.' },
        { q: 'Which carriers do you work with?', a: 'TruParcel integrates with UPS, FedEx, USPS, DHL, and regional carriers. If your shipping profile spans multiple carriers — which is common at higher volumes — our software consolidates all of them into a single audit workflow. You don\'t need separate processes for each carrier.' },
        { q: 'Is our shipping data kept confidential?', a: 'Yes. Every client engagement at TruParcel begins with a mutual NDA before any data is shared or reviewed. Your carrier account details, invoice data, and contract terms are never shared outside of the audit process. Data security and confidentiality are foundational to how we operate — not an afterthought.' },
        { q: 'What size companies do you work with?', a: 'TruParcel is designed for companies spending $500,000 or more annually on parcel shipping. At that threshold, billing errors become a predictable, ongoing source of recoverable revenue rather than a rare event. Volume is the qualifying factor — not company headcount, industry, or package dimensions.' },
      ]),
    ],
  },
  '/services/contract-analysis': {
    title: 'Carrier Contract Analysis — UPS, FedEx, USPS, DHL',
    h1: 'Surface the Hidden Costs in Your Carrier Contracts',
    description:
      "Carrier contracts bury cost drivers in surcharges and fine print. TruParcel equips you with clause-by-clause benchmarks so you enter renewal knowing what to ask.",
    heroImage: '/assets/images/contract-analysis-hero.webp',
    schema: [
      service(
        '/services/contract-analysis',
        'Carrier Contract Analysis',
        'Carrier Contract Analysis',
        "Forensic analysis of UPS, FedEx, USPS, and DHL parcel contracts. Benchmarks every term against current market rates and identifies hidden cost drivers before contract renewal.",
      ),
      faqSchema([
        { q: 'What is carrier contract analysis?', a: 'Carrier contract analysis is a systematic, clause-by-clause review of your UPS, FedEx, USPS, DHL, or regional carrier contracts — benchmarking your rates, surcharges, accessorial fees, and service guarantee terms against current market standards. The goal is to identify where your contract underperforms, where leverage exists before renewal, and where you\'re paying more than companies at comparable shipping volumes. It\'s different from a refund audit, which reviews invoices for billing errors. Contract analysis examines the terms that govern what you\'re billed in the first place.' },
        { q: 'How do I know if my UPS or FedEx contract is competitive?', a: 'The honest answer: you can\'t know without market data. Most companies benchmark against the carrier\'s published tariff, which tells you how much you\'re saving versus list price — not whether those savings are competitive for a company at your volume and shipping profile. A UPS or FedEx contract that looks strong against the published rate schedule can still be significantly behind market if the discount tiers, surcharge structures, and accessorial terms weren\'t negotiated with real benchmarks in hand. That\'s precisely what carrier contract analysis is designed to determine.' },
        { q: 'What is typically negotiable in a carrier contract?', a: 'More than most companies realize. Base rate discounts and tier thresholds are the most visible, but surcharge structures — fuel surcharges, residential fees, extended area surcharges — are often negotiable and compound significantly across high volume. Minimum volume commitments, service guarantee terms, accessorial fee schedules, and renewal notice windows are all negotiable with the right data and positioning.' },
        { q: 'How often should I review my carrier contract?', a: 'At minimum, before every renewal — and ideally on an annual basis even between renewals. Carrier pricing evolves, market benchmarks shift, and your own shipping profile changes in ways that affect what terms you can command. A contract that was competitive three years ago may no longer reflect your volume or the current market.' },
        { q: 'We negotiated our own contract — do we still need an analysis?', a: 'Yes — and this is one of the most common situations we work in. Companies that negotiate in-house often achieve real savings over published tariffs. What they typically lack is market benchmark data — what are companies at comparable volume profiles actually paying for similar service levels? Without that reference point, there\'s no way to know how far the conversation could have gone.' },
        { q: 'How does TruParcel charge for contract analysis?', a: 'TruParcel\'s fees are 100% performance-based — tied to the savings we identify and help you secure. There\'s no upfront cost, no retainer, and no charge if the analysis doesn\'t produce results. Every engagement begins under a mutual NDA, so your contract data and shipping details are protected before anything is shared.' },
        { q: 'Can you analyze contracts for multiple carriers at once?', a: 'Yes. We analyze UPS, FedEx, USPS, DHL, and regional carriers — simultaneously, across all your contracts. Cross-carrier analysis is often where the most significant insights come from: understanding how your volume distribution across carriers affects your leverage with each one, and whether your carrier mix is optimized for your shipping profile.' },
        { q: 'What happens after the contract analysis is complete?', a: 'The analysis is the beginning, not the end. The findings feed directly into rate negotiation — we use the benchmarks and identified gaps to prepare your carrier negotiation strategy and support the conversation. From there, our refund auditing service monitors ongoing invoice accuracy against the terms you\'ve secured.' },
      ]),
    ],
  },
  '/services/rate-negotiation': {
    title: 'Parcel Rate Negotiation — Lower Your Shipping Costs',
    h1: 'Level the Playing Field in Carrier Negotiations',
    description:
      "Carriers negotiate daily; most shippers don't. TruParcel equips you with market benchmarks and a clear plan, so you can save 20–30% on average. No upfront cost.",
    heroImage: '/assets/images/rate-negotiation-hero-001-36.webp',
    schema: [
      service(
        '/services/rate-negotiation',
        'Parcel Rate Negotiation',
        'Carrier Rate Negotiation',
        "End-to-end UPS, FedEx, USPS, and DHL contract negotiation. Average client savings of 20-30%. Performance-based — no upfront fees.",
      ),
      faqSchema([
        { q: 'What is parcel contract negotiation?', a: 'Parcel contract negotiation is the process of securing improved rates, surcharge structures, service guarantee terms, and accessorial fee schedules from carriers like UPS, FedEx, USPS, and DHL. A negotiated contract replaces published tariff rates with terms specific to your business — your volume, your service levels, your carrier mix. The difference between a well-negotiated contract and a poorly structured one can represent 20–40% of your annual parcel spend.' },
        { q: 'Should I hire a third party for carrier contract negotiation?', a: 'For most companies spending $500K or more annually on parcel shipping, the answer is yes — and the reason comes down to benchmarks and expertise. Carriers negotiate contracts every day. Their teams know what terms are standard, what concessions are available, and where they\'re willing to move. Most in-house teams do this once every few years, without market data on what comparable companies are actually paying. A third-party negotiation partner levels that asymmetry.' },
        { q: 'How do I get better UPS or FedEx rates?', a: 'Three things move the conversation: a complete shipping profile, market benchmarks, and carrier-specific negotiation expertise. Your shipping profile gives you a documented basis for what you\'re asking. Market benchmarks tell you what companies at your spend level are actually paying — replacing the published tariff as your reference point. And carrier expertise tells you where UPS or FedEx have genuine flexibility and how to sequence the conversation for the best outcome.' },
        { q: 'How much can I save by renegotiating my carrier contract?', a: 'TruParcel clients typically save 20–30% on average, with some engagements reaching up to 40%. The actual savings depend on how far your current contract is from market rates, your shipping profile and volume level, how your carrier mix is structured, and how long since your last negotiation. Companies that have never formally negotiated tend to see the largest improvements.' },
        { q: 'Can TruParcel negotiate with multiple carriers at the same time?', a: 'Yes — and this is one of the most effective approaches available. Negotiating with multiple carriers simultaneously introduces competitive tension into each conversation. When UPS knows FedEx is at the table, and FedEx knows the same about UPS, both carriers move further than they would in a bilateral discussion. TruParcel negotiates across UPS, FedEx, USPS, DHL, and regional carriers.' },
        { q: 'How does TruParcel charge for negotiation services?', a: 'TruParcel\'s fees are 100% performance-based — a percentage of the savings secured through the negotiation. There is no upfront cost, no retainer, and no fee if we don\'t improve your terms. Every engagement begins with a mutual NDA before any data is shared, and our incentives are entirely aligned with the outcome: we earn when you save.' },
        { q: 'What if we already have a logistics team — do we still need TruParcel?', a: 'Yes — and this is one of the most common situations we work in. For companies with a logistics team, we work alongside them, not around them. What we bring is real market benchmark data from comparable contracts, carrier-specific knowledge built across hundreds of negotiations, and a fully documented shipping profile that gives your team a stronger basis for every ask.' },
        { q: 'How long does a carrier contract negotiation take?', a: 'The preparation phase — shipping profile analysis, contract review, benchmark research, and strategy development — typically takes two to four weeks. The carrier negotiation itself can range from a few weeks to a few months depending on how many carriers are involved, whether you\'re negotiating new contracts or renewals, and how quickly carriers respond.' },
      ]),
    ],
  },
  '/services/shipping-strategy': {
    title: 'Parcel Shipping Strategy & Cost Optimization',
    h1: 'A Parcel Shipping Strategy Built Around Your Data',
    description:
      'Carrier mix and service levels shape every parcel dollar you spend. TruParcel gives you a data-backed strategy across carriers so you can save 20–30% on average.',
    heroImage: '/assets/images/shipping-strategy-hero-drone-002-45.webp',
    schema: [
      service(
        '/services/shipping-strategy',
        'Parcel Shipping Strategy',
        'Shipping Strategy Consulting',
        "Strategic optimization of parcel shipping profile across carriers, service levels, and lanes. Typically delivers 20-30% savings on annual spend.",
      ),
      faqSchema([
        { q: 'What is a parcel shipping strategy?', a: 'A parcel shipping strategy is the set of decisions a company makes about how it ships — carrier selection, service level choices, packaging dimensions, fulfillment location, and zone distribution — that collectively determine what it costs to move a package from origin to destination. It\'s distinct from contract negotiation, which addresses the rate applied to each shipment. Shipping strategy addresses the variables that determine what rate tier applies, which carrier charges that rate, and how many surcharges get added on top.' },
        { q: 'How can I reduce my UPS or FedEx shipping costs?', a: 'Most companies start with contract rates — and that\'s worth doing. But the more complete answer involves analyzing how you ship, not just what rate you\'re paying. Carrier mix, packaging analysis, zone distribution, and service level analysis typically identify more savings than a rate renegotiation alone — and those savings don\'t require a new contract.' },
        { q: 'What is dimensional weight pricing and how does it affect my shipping costs?', a: 'Dimensional weight pricing is a billing method used by UPS, FedEx, USPS, and DHL in which carriers charge based on the greater of actual weight or dimensional weight — calculated by multiplying package dimensions and dividing by a carrier-specific divisor (typically 139 for UPS and FedEx). If the result exceeds the actual weight, you\'re billed at the dimensional weight rate. For companies shipping products in packaging that isn\'t tightly fitted to product dimensions, dim weight charges can significantly inflate cost per shipment.' },
        { q: 'What is zone skipping in shipping?', a: 'Zone skipping is a shipping strategy in which a company consolidates shipments destined for the same geographic region, transports that consolidated volume to a distribution facility closer to the final destinations, and then injects packages into the carrier network at a lower zone. The result is that individual packages are charged at a lower zone rate, reducing cost per shipment. Zone skipping makes the most sense for companies shipping high volumes to predictable geographic concentrations.' },
        { q: 'How do I know if my carrier mix is optimized?', a: 'In most cases, you don\'t — and that\'s the honest answer. Carrier mix optimization requires modeling your actual shipment data against each carrier\'s rate structure, zone maps, surcharge schedules, and service performance across your specific shipment types. A shipping profile analysis is the only way to determine whether your current carrier mix reflects the best balance of cost, performance, and leverage.' },
        { q: 'How much can shipping strategy optimization save?', a: 'TruParcel clients typically achieve savings of 20–30% on average, with some engagements reaching up to 40%. The savings from shipping strategy are additive to contract negotiation savings — a better contract and a better-structured shipping profile together produce more than either does alone.' },
        { q: 'How does TruParcel charge for shipping strategy analysis?', a: 'TruParcel\'s fees are 100% performance-based — a percentage of the documented savings generated through the engagement. There is no upfront cost, no retainer, and no fee if we don\'t deliver measurable improvement. Every engagement is covered by a mutual NDA before any data is shared.' },
        { q: 'How does shipping strategy relate to contract negotiation?', a: 'Shipping strategy and contract negotiation address different parts of the same problem, and they compound when done together. Shipping strategy changes how you ship — carrier selection, packaging, service levels, zone optimization. Contract negotiation changes what rate is applied. The shipping profile analysis that powers a strategy engagement is also the foundation of a stronger contract negotiation, building the intelligence that makes the next carrier conversation fundamentally more effective.' },
      ]),
    ],
  },
  '/resources/carrier-guides': {
    title: 'Carrier Guides — FedEx, UPS, USPS, DHL & More',
    h1: 'The TruParcel Carrier Guide Library',
    description:
      'Guides for business shippers on FedEx, UPS, USPS, DHL, regional carriers, and freight — surcharges, billing errors, contract terms, and how to optimize each.',
    schema: {
      '@type': 'CollectionPage',
      '@id': `${SITE_URL}/resources/carrier-guides#page`,
      url: `${SITE_URL}/resources/carrier-guides`,
      name: 'TruParcel Carrier Guides',
      isPartOf: { '@id': ORG_ID },
      breadcrumb: breadcrumbs([
        { name: 'Home', url: '/' },
        { name: 'Carrier Guides' },
      ]),
    },
  },
  '/resources/carrier-guides/fedex': {
    title: 'FedEx Carrier Guide — Surcharges & Contracts',
    h1: 'The FedEx Carrier Guide for Business Shippers',
    description:
      'FedEx surcharges, billing errors, refund claims, contract negotiation, and how FedEx compares to UPS — what high-volume business shippers need to know.',
    schema: [
      {
        '@type': 'Article',
        '@id': `${SITE_URL}/resources/carrier-guides/fedex#article`,
        url: `${SITE_URL}/resources/carrier-guides/fedex`,
        headline: 'FedEx Carrier Guide — Surcharges, Billing Errors & Contract Negotiation',
        articleSection: 'Carrier Guides',
        publisher: { '@id': ORG_ID },
        breadcrumb: breadcrumbs([
          { name: 'Home', url: '/' },
          { name: 'Carrier Guides', url: '/resources/carrier-guides' },
          { name: 'FedEx' },
        ]),
      },
      // Moved from src/pages/resources/carrier-guides/fedex/page.tsx's client-only
      // FAQ_SCHEMA (2026-07-24) — that copy only rendered post-hydration via React,
      // invisible to non-JS crawlers. Content unchanged, matches visible page copy.
      faqSchema([
        { q: 'How does FedEx perform on domestic express compared to UPS?', a: 'FedEx is strong — particularly for early morning and overnight delivery commitments. UPS is competitive across most domestic express service levels.' },
        { q: 'How does FedEx Ground compare to UPS Ground?', a: 'FedEx Ground has improved significantly following network integration. UPS Ground has historically maintained strong delivery density in most markets.' },
        { q: 'Which carrier is better for international shipping, FedEx or UPS?', a: 'Both are competitive on major international lanes. FedEx is particularly strong on International Priority services to key global markets.' },
        { q: 'How complex are FedEx surcharges compared to UPS?', a: 'Both carriers have high surcharge complexity with frequent schedule changes and multiple tiers. FedEx\'s January 2026 cubic volume additions to additional handling and oversize thresholds are a recent example of the ongoing complexity.' },
        { q: 'Is the FedEx contract structure negotiable?', a: 'Yes, FedEx contracts are negotiable at sufficient volume. Key negotiable elements include base rate discounts by service and weight, fuel surcharge caps, residential delivery surcharge reductions, and delivery area surcharge waivers for specific ZIP tiers.' },
        { q: 'How does the FedEx claims process compare to UPS?', a: 'Both FedEx and UPS have documentation-heavy claims processes with strict filing deadlines. Missing the 15-calendar-day window for service guarantee claims is the most common reason recoverable money goes uncollected.' },
      ]),
    ],
  },
  '/resources/carrier-guides/ups': {
    title: 'UPS Carrier Guide — Surcharges & Contracts',
    h1: 'The UPS Carrier Guide for Business Shippers',
    description:
      'UPS surcharges, billing errors, refund claims, contract negotiation, and how UPS compares to FedEx — what high-volume business shippers need to know.',
    schema: [
      {
        '@type': 'Article',
        '@id': `${SITE_URL}/resources/carrier-guides/ups#article`,
        url: `${SITE_URL}/resources/carrier-guides/ups`,
        headline: 'UPS Carrier Guide — Surcharges, Billing Errors, Refunds & Contracts',
        articleSection: 'Carrier Guides',
        publisher: { '@id': ORG_ID },
        breadcrumb: breadcrumbs([
          { name: 'Home', url: '/' },
          { name: 'Carrier Guides', url: '/resources/carrier-guides' },
          { name: 'UPS' },
        ]),
      },
      // Moved from page.tsx's client-only FAQ_SCHEMA (2026-07-24) — see fedex entry above.
      faqSchema([
        { q: 'How does UPS Ground compare to FedEx Ground?', a: 'UPS Ground has historically maintained stronger delivery density in most U.S. markets. FedEx Ground has improved significantly following network integration. For B2B commercial ground shipping, UPS is often the benchmark; for certain residential geographies, results vary by market.' },
        { q: 'What is UPS SurePost and when should I use it?', a: 'UPS SurePost combines UPS pickup and line-haul with USPS last-mile delivery. It is most cost-effective for lightweight residential packages, particularly those under one pound, where it significantly reduces residential surcharge exposure compared to standard UPS Ground rates.' },
        { q: 'Is the UPS contract structure negotiable?', a: 'Yes, UPS contracts are negotiable at sufficient volume. Key negotiable elements include base rate discounts by service and weight, fuel surcharge caps, residential delivery surcharge reductions, delivery area surcharge waivers for specific ZIP tiers, and minimum revenue commitment flexibility.' },
        { q: 'How does the UPS claims process work?', a: 'UPS service guarantee claims must be filed within 15 calendar days of the scheduled delivery date. Billing dispute deadlines vary by claim type. Claims are filed through the UPS Billing Center. Credits are applied to the account on subsequent invoices, not as cash refunds.' },
        { q: 'How do UPS surcharges compare to FedEx?', a: 'Both UPS and FedEx have high surcharge complexity with frequent schedule changes. Key structural differences include the dimensional factor used for DIM weight calculations and their respective fuel surcharge index tables. A direct comparison requires modeling your actual shipment mix against both carriers\' surcharge schedules.' },
      ]),
    ],
  },
  '/resources/carrier-guides/usps': {
    title: 'USPS Carrier Guide — Pricing & Billing Errors',
    h1: 'The USPS Carrier Guide for Business Shippers',
    description:
      'Complete USPS guide for business shippers — pricing structures, billing errors, refund claims, contract options, and when USPS fits your carrier mix.',
    schema: [
      {
        '@type': 'Article',
        '@id': `${SITE_URL}/resources/carrier-guides/usps#article`,
        url: `${SITE_URL}/resources/carrier-guides/usps`,
        headline: 'USPS Carrier Guide — Pricing, Billing Errors, Refunds & More',
        articleSection: 'Carrier Guides',
        publisher: { '@id': ORG_ID },
        breadcrumb: breadcrumbs([
          { name: 'Home', url: '/' },
          { name: 'Carrier Guides', url: '/resources/carrier-guides' },
          { name: 'USPS' },
        ]),
      },
      // Moved from page.tsx's client-only FAQ_SCHEMA (2026-07-24) — see fedex entry above.
      faqSchema([
        { q: 'Does USPS charge a residential delivery surcharge?', a: 'No. USPS does not apply a residential delivery surcharge. This is one of the most significant structural cost differences between USPS and private carriers like UPS and FedEx, which both charge a per-package residential surcharge on every residential delivery.' },
        { q: 'How does USPS dimensional weight work?', a: 'USPS applies dimensional weight pricing only to packages that exceed one cubic foot (1,728 cubic inches). Packages at or below one cubic foot are billed at actual weight only, using a DIM factor of 166. This is a meaningful advantage over UPS and FedEx, which apply DIM weight to all packages regardless of size.' },
        { q: 'Can I get a refund from USPS for a late delivery?', a: 'Yes, but only for Priority Mail Express, which carries a money-back guarantee. Claims must be filed within 30 calendar days of the mailing date. Priority Mail and Ground Advantage do not carry a service guarantee refund. Billing error disputes must also be filed within 30 days of the billing date.' },
        { q: 'What is a USPS Negotiated Service Agreement (NSA)?', a: 'A USPS Negotiated Service Agreement is a custom pricing contract available to high-volume shippers. NSAs can include discounts beyond Commercial Base Pricing rates in exchange for volume commitments. NSA terms are subject to Postal Regulatory Commission review and typically run 2–3 years.' },
        { q: 'When does USPS make sense over UPS or FedEx?', a: 'USPS is most cost-competitive for lightweight packages under one pound, residential deliveries (no residential surcharge), rural and remote addresses, and Saturday delivery without surcharge. For heavier packages, time-definite express delivery, or B2B commercial shipments requiring detailed tracking, private carriers typically outperform USPS.' },
      ]),
    ],
  },
  '/resources/carrier-guides/dhl': {
    title: 'DHL Carrier Guide — Surcharges & Contracts',
    h1: 'The DHL Carrier Guide for Business Shippers',
    description:
      'Complete DHL guide for business shippers — surcharges, billing errors, refund claims, contract structures, and when DHL is right for international shipping.',
    schema: [
      {
        '@type': 'Article',
        '@id': `${SITE_URL}/resources/carrier-guides/dhl#article`,
        url: `${SITE_URL}/resources/carrier-guides/dhl`,
        headline: 'DHL Carrier Guide — Surcharges, Billing Errors, Contracts & More',
        articleSection: 'Carrier Guides',
        publisher: { '@id': ORG_ID },
        breadcrumb: breadcrumbs([
          { name: 'Home', url: '/' },
          { name: 'Carrier Guides', url: '/resources/carrier-guides' },
          { name: 'DHL' },
        ]),
      },
      // Moved from page.tsx's client-only FAQ_SCHEMA (2026-07-24) — see fedex entry above.
      faqSchema([
        { q: 'Does DHL have a money-back guarantee?', a: 'Yes. DHL Express offers a money-back guarantee on most express services including DHL Express Worldwide, DHL Express 12:00, and DHL Express 9:00. Claims must be filed within 30 calendar days of the scheduled delivery date. DHL does not proactively issue refunds — claims must be actively filed.' },
        { q: 'How does DHL calculate dimensional weight?', a: 'DHL Express uses a DIM factor of 5,000 for measurements in centimeters (L × W × H ÷ 5,000) for international shipments, equivalent to a factor of 139 for measurements in inches. The billed weight is the greater of actual weight or dimensional weight.' },
        { q: 'Can I negotiate DHL pricing?', a: 'Yes. DHL negotiates commercial pricing through Negotiated Service Agreements (NSAs) for high-volume shippers. NSA terms include base rate discounts by service level and weight break, fuel surcharge provisions, and volume commitment structures. Fuel surcharge caps and annual rate increase provisions are among the most impactful negotiable elements.' },
        { q: 'How does DHL compare to FedEx International and UPS Worldwide?', a: 'DHL has historically maintained the deepest international network, particularly in emerging markets and remote international destinations. FedEx International Priority and UPS Worldwide Express are credible alternatives on most major lanes. The right approach for most international shippers is a primary/secondary structure that maintains competitive pressure on the primary carrier.' },
        { q: 'Does DHL do domestic U.S. shipping?', a: 'DHL Express is not a competitive domestic U.S. carrier for standard ground or domestic express services. DHL eCommerce provides some domestic services through postal and delivery partner networks. For domestic U.S. parcel volume, UPS, FedEx, and USPS are the appropriate carriers.' },
      ]),
    ],
  },
  '/resources/carrier-guides/regional-carriers': {
    title: 'Regional Carriers Guide — OnTrac, LSO & More',
    h1: 'The Regional Carriers Guide for Business Shippers',
    description:
      'Complete guide to regional parcel carriers — OnTrac, LSO, Spee-Dee, and others — pricing, billing errors, claims, agreements, and carrier mix strategy.',
    schema: [
      {
        '@type': 'Article',
        '@id': `${SITE_URL}/resources/carrier-guides/regional-carriers#article`,
        url: `${SITE_URL}/resources/carrier-guides/regional-carriers`,
        headline: 'Regional Carriers Guide — OnTrac, LSO, Spee-Dee & More',
        articleSection: 'Carrier Guides',
        publisher: { '@id': ORG_ID },
        breadcrumb: breadcrumbs([
          { name: 'Home', url: '/' },
          { name: 'Carrier Guides', url: '/resources/carrier-guides' },
          { name: 'Regional Carriers' },
        ]),
      },
      // Moved from page.tsx's client-only FAQ_SCHEMA (2026-07-24) — see fedex entry above.
      faqSchema([
        { q: 'What are the major regional parcel carriers in the U.S.?', a: 'Major U.S. regional parcel carriers include OnTrac (Western U.S.), LSO / Lone Star Overnight (South Central, primarily Texas), Spee-Dee Delivery (Midwest and Upper Midwest), Courier Express (Northeast), and Pitt Ohio (Mid-Atlantic and Midwest). Service territories and carrier ownership change frequently.' },
        { q: 'Are regional carriers cheaper than UPS and FedEx?', a: 'Regional carriers typically offer lower total cost within their service territory — lower base rates, lower residential surcharges, lower fuel surcharges, and lower peak surcharges than UPS and FedEx. The magnitude of the advantage varies by carrier, geography, and shipment profile and requires total cost modeling to quantify.' },
        { q: 'What is OnTrac and where does it deliver?', a: 'OnTrac is a Western U.S. regional parcel carrier operating in California, Arizona, Nevada, Oregon, Washington, Utah, Colorado, Idaho, and New Mexico, with ongoing expansion. OnTrac competes with UPS and FedEx Ground in the Western U.S. and typically offers meaningfully lower rates for residential deliveries in its service territory.' },
        { q: 'When does it make sense to use a regional carrier instead of UPS or FedEx?', a: 'Regional carriers make sense when you have significant delivery concentration in their service territory, particularly for residential deliveries; when total cost modeling (including all surcharges) confirms a per-package advantage; and when service performance validation confirms the carrier reliably meets delivery commitments in your core markets.' },
        { q: 'Do regional carriers offer service guarantees?', a: 'Most regional carriers offer service guarantees on express and time-definite services, but guarantee terms vary by carrier. Claim windows are carrier-specific and some are shorter than the 15-day window at UPS and FedEx. Service guarantee claims must be actively filed — regional carriers do not proactively issue credits for missed commitments.' },
      ]),
    ],
  },
  '/resources/carrier-guides/freight': {
    title: 'Freight Guide — LTL Accessorials, Billing & Claims',
    h1: 'The Freight Guide for Business Shippers',
    description:
      'Complete freight guide for business shippers — LTL accessorial charges, billing errors, Carmack Amendment claims, tariff pricing, and FAK provisions.',
    schema: [
      {
        '@type': 'Article',
        '@id': `${SITE_URL}/resources/carrier-guides/freight#article`,
        url: `${SITE_URL}/resources/carrier-guides/freight`,
        headline: 'Freight Guide — LTL Accessorials, Billing Errors, Carmack Amendment & Contracts',
        articleSection: 'Carrier Guides',
        publisher: { '@id': ORG_ID },
        breadcrumb: breadcrumbs([
          { name: 'Home', url: '/' },
          { name: 'Carrier Guides', url: '/resources/carrier-guides' },
          { name: 'Freight' },
        ]),
      },
      // Moved from page.tsx's client-only FAQ_SCHEMA (2026-07-24) — see fedex entry above.
      faqSchema([
        { q: 'What is the difference between LTL and FTL freight?', a: 'LTL (Less-Than-Truckload) freight shares trailer space with other shippers and is priced per hundredweight based on freight class. FTL (Full Truckload) dedicates a full trailer to one shipper and is priced per load. LTL is typically cost-effective under 10,000–12,000 lbs; FTL is often more economical for heavier shipments, provides lower damage risk from reduced terminal handling, and offers faster transit in many lanes.' },
        { q: 'What is a freight class and how does it affect shipping cost?', a: 'Freight class is an NMFC (National Motor Freight Classification) system of 18 classes from 50 to 500 that determines LTL pricing. Class is based on density (weight per cubic foot), stowability, handling difficulty, and liability. Higher classes command higher per-hundredweight rates. Incorrect freight class at tender results in carrier reclassification and a higher invoice after delivery.' },
        { q: 'How long do I have to file a freight claim under the Carmack Amendment?', a: 'The Carmack Amendment (49 U.S.C. § 14706) gives shippers 9 months from delivery (or expected delivery for complete loss) to file a cargo claim. Separately, overcharge claims have an 18-month statute of limitations from the invoice date. Carriers must acknowledge cargo claims within 30 days and provide final disposition within 120 days.' },
        { q: 'What is FAK in freight shipping?', a: 'FAK (Freight All Kinds) is a contracted rate provision that rates a range of NMFC freight classes as a single class regardless of actual commodity classification. For example, a FAK provision might rate all classes 85–150 as class 85. FAK simplifies billing and protects shippers with mixed commodity profiles from high-class reclassification surcharges.' },
        { q: 'What are the most common LTL freight billing errors?', a: 'The most common LTL freight billing errors are: freight class misclassification (carrier-initiated reclassification applied incorrectly or to the wrong shipment); incorrect dimensions or weight (reweigh applied when shipper measurement was accurate); duplicate charges (same PRO billed twice); incorrect FAK application (carrier billing system ignores FAK provision); accessorial misapplication (liftgate or residential charged on dock-equipped or commercial locations); and incorrect discount application (wrong tariff base or discount percentage used).' },
      ]),
    ],
  },
  '/resources/case-studies': {
    title: 'Client Case Studies — Real Savings, Real Businesses',
    h1: 'Client Case Studies & Results',
    description:
      'Real TruParcel client case studies — see how businesses saved 20-30% on parcel shipping through contract analysis, audits, and negotiation.',
    schema: {
      '@type': 'CollectionPage',
      '@id': `${SITE_URL}/resources/case-studies#page`,
      url: `${SITE_URL}/resources/case-studies`,
      name: 'TruParcel Client Case Studies',
      isPartOf: { '@id': ORG_ID },
      breadcrumb: breadcrumbs([
        { name: 'Home', url: '/' },
        { name: 'Case Studies' },
      ]),
    },
  },
  '/resources/gri-report': {
    title: 'GRI Report — UPS & FedEx Rate Increase Data',
    h1: 'UPS & FedEx General Rate Increase Report',
    description:
      "Track UPS and FedEx General Rate Increase history. TruParcel's GRI report shows year-over-year rate changes and historical data for benchmarking.",
    schema: [
      {
        '@type': 'Article',
        '@id': `${SITE_URL}/resources/gri-report#article`,
        url: `${SITE_URL}/resources/gri-report`,
        headline: 'UPS & FedEx General Rate Increase Report',
        articleSection: 'Industry Reports',
        license: 'https://creativecommons.org/licenses/by-nd/4.0/',
        publisher: { '@id': ORG_ID },
        breadcrumb: breadcrumbs([
          { name: 'Home', url: '/' },
          { name: 'GRI Report' },
        ]),
      },
      // Moved from page.tsx's client-only FAQ_SCHEMA (2026-07-24) — see fedex entry above.
      faqSchema([
        { q: 'What is a General Rate Increase (GRI)?', a: "A General Rate Increase is an annual adjustment to UPS and FedEx's published base rates, typically announced in Q4 and effective January of the following year. GRIs apply to all services — air and ground — and affect both list rate shippers and negotiated contract shippers. The net impact on any individual account depends on how discounts are structured within the contract." },
        { q: 'Does the GRI apply to negotiated contract rates?', a: 'Yes — but the impact depends on how discounts are structured. Percentage-off discount contracts mean the dollar amount of the increase compounds as the base rate rises. Some contracts include GRI cap provisions that limit how much of the increase passes through to the shipper. Most do not include these provisions unless they were specifically negotiated.' },
        { q: 'How much have UPS and FedEx rates increased since 2018?', a: "The ground residential minimum charge has increased 65% for FedEx — from $11.18 in 2018 to $18.44 in 2026 — and 63% for UPS, from $11.37 to $18.49 over the same period. Annual GRI percentages ranged from 4.9% to 6.9% across those eight years. The compounding effect of sequential annual increases is significantly larger than any single year's percentage suggests." },
        { q: 'Why do UPS and FedEx always announce the same GRI?', a: "UPS and FedEx have matched each other's GRI percentage exactly in every year since 2022. This reflects the duopolistic structure of the U.S. parcel carrier market. Switching carriers will not reduce GRI exposure — both carriers raise at comparable rates. The more productive question is how the contract is structured relative to the increase and whether the current rate reflects the shipper's actual volume leverage." },
        { q: 'When does the 2026 GRI take effect?', a: 'The 2026 GRI took effect in January 2026 for both UPS and FedEx. Exact effective dates can vary by service type and are documented in the downloadable GRI report. Negotiated contract terms may affect when and how the increase applies to specific accounts.' },
        { q: 'What is the best way to respond to a GRI?', a: 'Four actions are worth taking in the weeks following a GRI announcement: audit your contract structure to understand how the GRI is absorbed; review full surcharge exposure beyond the headline rate percentage; audit recent invoices for billing errors that are now more expensive at higher rates; and prepare for the next contract negotiation using the GRI as leverage for restructuring.' },
      ]),
      // Moved from page.tsx's client-only DATASET_SCHEMA (2026-07-24).
      {
        '@type': 'Dataset',
        name: 'UPS & FedEx General Rate Increase Historical Data 2016–2026',
        description:
          'Annual GRI percentages for UPS and FedEx from 2016 to 2026, plus ground residential fees, commercial minimum charges, and ground residential minimum totals from 2018 to 2026.',
        url: `${SITE_URL}/resources/gri-report#historical-data`,
        creator: { '@id': ORG_ID },
        temporalCoverage: '2016/2026',
        license: 'https://creativecommons.org/licenses/by-nd/4.0/',
        about: [
          { '@type': 'Thing', name: 'UPS rate increase history' },
          { '@type': 'Thing', name: 'FedEx rate increase history' },
          { '@type': 'Thing', name: 'Parcel carrier GRI data' },
        ],
      },
    ],
  },
};

const DATE_PREFIX = /^(\d{4}-\d{2}-\d{2})-(.+)$/;

// Append the brand suffix only if the result still fits within TITLE_MAX.
// If it doesn't fit, we still want the title to be different from the H1,
// so we try a shorter suffix or just return the body (which should be
// distinct from the H1 defined in STATIC_META or derived from blog title).
function withBrand(body) {
  if (body.endsWith(BRAND_SUFFIX)) return body;
  const full = `${body}${BRAND_SUFFIX}`;
  if (full.length <= TITLE_MAX) return full;

  const prefix = 'TruParcel: ';
  if (!body.startsWith('TruParcel') && (prefix + body).length <= TITLE_MAX) {
    return prefix + body;
  }

  // If even that doesn't fit within 60, we still want to be DIFFERENT from
  // the H1 (which is usually the unbranded body).
  return full;
}

// Trim at the last word boundary before maxLen so descriptions don't end on a
// half-word. Caller is responsible for ensuring the source is meaningful.
// Prefer ending on a complete sentence when one ends at or after
// DESC_SENTENCE_MIN chars; otherwise cut at a word boundary and append an
// ellipsis so SERP snippets never end mid-thought.
const DESC_SENTENCE_MIN = 100;
function trimDesc(desc) {
  if (desc.length <= DESC_MAX) return desc;
  const window = desc.slice(0, DESC_MAX + 1);
  const sentenceEnd = Math.max(
    window.lastIndexOf('. '),
    window.lastIndexOf('! '),
    window.lastIndexOf('? '),
  );
  if (sentenceEnd + 1 >= DESC_SENTENCE_MIN) return desc.slice(0, sentenceEnd + 1);
  const cut = desc.lastIndexOf(' ', DESC_MAX - 1);
  const base = (cut > 0 ? desc.slice(0, cut) : desc.slice(0, DESC_MAX - 1)).trimEnd();
  return `${base.replace(/[\s,;:—–-]+$/, '')}…`;
}

async function getBlogMeta() {
  // TruParcel: no blog on this site — skip when content/blog is absent.
  if (!existsSync(BLOG_DIR)) return {};
  const files = await readdir(BLOG_DIR);
  const today = new Date().toISOString().substring(0, 10);

  // First pass: lightweight parse of every post so we can compute each
  // post's related-posts list before building the full manifest entries
  // below. Mirrors the relatedPosts logic in src/pages/blog/post/page.tsx
  // (same category, most recent first, excluding itself) so the worker's
  // static pre-hydration fallback links match what the hydrated page
  // actually renders. Only already-published posts (date <= today) are
  // considered, so we never inject a static link to a post that 404s on
  // the live site (see the date-gating rule in src/lib/blog.ts).
  const records = [];
  for (const filename of files) {
    if (!filename.endsWith('.md') || filename === 'TEMPLATE.md') continue;

    const name = filename.slice(0, -3);
    const m = DATE_PREFIX.exec(name);
    const slug = m ? m[2] : name;

    const raw = await readFile(join(BLOG_DIR, filename), 'utf8');
    const { data } = matter(raw);

    const title = data?.title ? String(data.title).trim() : '';
    const category = data?.category ? String(data.category).trim() : undefined;
    const rawDate = data?.date ? String(data.date).substring(0, 10) : (m ? m[1] : '2020-01-01');

    records.push({ filename, slug, m, title, category, rawDate, data });
  }

  const publishedSummaries = records
    .filter((r) => r.rawDate <= today && r.title)
    .map((r) => ({ slug: r.slug, title: r.title, category: r.category, date: r.rawDate }))
    .sort((a, b) => b.date.localeCompare(a.date));

  function relatedPostsFor(slug, category) {
    if (!category) return undefined;
    const related = publishedSummaries
      .filter((p) => p.slug !== slug && p.category === category)
      .slice(0, 3)
      .map((p) => ({ slug: p.slug, title: p.title }));
    return related.length > 0 ? related : undefined;
  }

  // Chronological neighbors, independent of category. relatedPostsFor()
  // above always surfaces the same top-3-per-category posts to every post
  // in that category, so only ~3-4 posts per category ever pick up a
  // second inbound link from it (confirmed via SE Ranking audit: 214/257
  // pages still flagged "one inbound internal link" after relatedPosts
  // shipped). Older/newer-by-date neighbors give every post exactly one
  // more inbound link regardless of category or how far back it sits.
  // publishedSummaries is sorted newest-first, so index-1 is newer and
  // index+1 is older. Mirrors the same neighbor lookup in
  // src/pages/blog/post/page.tsx.
  function adjacentPostsFor(slug) {
    const index = publishedSummaries.findIndex((p) => p.slug === slug);
    if (index === -1) return {};
    const newer = index > 0 ? publishedSummaries[index - 1] : undefined;
    const older = index < publishedSummaries.length - 1 ? publishedSummaries[index + 1] : undefined;
    return {
      newerPost: newer ? { slug: newer.slug, title: newer.title } : undefined,
      olderPost: older ? { slug: older.slug, title: older.title } : undefined,
    };
  }

  const out = {};
  for (const { slug, m, title, category, data } of records) {
    const seoTitle = data?.seo_title ? String(data.seo_title).trim() : '';
    // The crawler-facing <title> prefers seo_title (keyword-optimized); the
    // human-readable title remains the visible H1 and the Article headline.
    const metaTitle = seoTitle || title;
    const description = data?.description ? String(data.description).trim() : '';
    const author = data?.author ? String(data.author).trim() : 'TruParcel Team';
    const date = data?.date ? new Date(data.date).toISOString() : (m ? new Date(m[1]).toISOString() : undefined);
    const img = data?.img ? String(data.img).trim() : undefined;
    const heroImage = img ? (img.startsWith('http') ? img : `${SITE_URL}${img}`) : undefined;

    if (title || description) {
      const { newerPost, olderPost } = adjacentPostsFor(slug);
      out[`/blog/${slug}`] = {
        title: metaTitle ? withBrand(metaTitle) : undefined,
        h1: title || undefined,
        description: description ? trimDesc(description) : undefined,
        heroImage,
        relatedPosts: relatedPostsFor(slug, category),
        newerPost,
        olderPost,
        schema: {
          '@type': 'Article',
          '@id': `${SITE_URL}/blog/${slug}#article`,
          url: `${SITE_URL}/blog/${slug}`,
          headline: title,
          datePublished: date,
          author: { '@type': 'Person', name: author },
          publisher: { '@id': ORG_ID },
          ...(category ? { articleSection: category } : {}),
          breadcrumb: breadcrumbs([
            { name: 'Home', url: '/' },
            { name: 'Blog', url: '/blog' },
            { name: title },
          ]),
        },
      };
    }
  }
  return out;
}

async function main() {
  const blogMeta = await getBlogMeta();
  const staticMeta = {};
  for (const [path, { title, h1, description, schema, heroImage }] of Object.entries(STATIC_META)) {
    staticMeta[path] = {
      title: withBrand(title),
      h1: h1 || title,
      description: trimDesc(description),
      heroImage: heroImage ? (heroImage.startsWith('http') ? heroImage : `${SITE_URL}${heroImage}`) : undefined,
      ...(schema ? { schema } : {}),
    };
  }

  const all = { ...staticMeta, ...blogMeta };

  // Strip undefined fields and sort keys for stable diffs.
  const cleaned = Object.fromEntries(
    Object.entries(all)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([k, v]) => [
        k,
        Object.fromEntries(Object.entries(v).filter(([, val]) => val !== undefined)),
      ]),
  );

  await writeFile(OUTPUT, JSON.stringify(cleaned, null, 2) + '\n');

  // Report findings.
  const total = Object.keys(cleaned).length;
  const staticCount = Object.keys(staticMeta).length;
  const blogCount = Object.keys(blogMeta).length;
  console.log(
    `✓ wrote ${OUTPUT.replace(ROOT + '/', '')} — ${total} entries (${staticCount} static, ${blogCount} blog)`,
  );

  const longTitles = Object.entries(cleaned).filter(([, v]) => v.title && v.title.length > TITLE_MAX);
  const longDescs = Object.entries(cleaned).filter(
    ([, v]) => v.description && v.description.length > DESC_MAX,
  );

  if (longTitles.length > 0) {
    console.log(`\n⚠ ${longTitles.length} titles still over ${TITLE_MAX} chars (need editorial trim):`);
    for (const [path, v] of longTitles.slice(0, 20).sort(([, a], [, b]) => b.title.length - a.title.length)) {
      console.log(`  ${v.title.length}  ${path}`);
    }
    if (longTitles.length > 20) console.log(`  …and ${longTitles.length - 20} more`);
  }

  if (longDescs.length > 0) {
    console.log(`\n⚠ ${longDescs.length} descriptions still over ${DESC_MAX} chars (unexpected):`);
    for (const [path] of longDescs.slice(0, 10)) console.log(`  ${path}`);
  }
}

main().catch((err) => {
  console.error('✗ page meta generation failed:', err);
  process.exit(1);
});
