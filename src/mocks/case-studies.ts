export type ServiceTag =
  | 'Contract Negotiation'
  | 'Cost Analysis'
  | 'Shipping Cost Analysis'
  | 'Parcel Audit'
  | 'Carrier Mix'
  | 'Service Optimization'
  | 'Declared Value Optimization'
  | 'Rebate Recovery';

export type IndustryTag =
  | 'all'
  | 'food-beverage'
  | 'manufacturing'
  | 'building-materials'
  | 'beauty-cosmetics';

export interface KeyMetric {
  label: string;
  value: string;
  sub?: string;
}

export interface ChallengeBlock {
  headline: string;
  paragraphs: string[];
}

export interface ResultStream {
  label: string;
  value: string;
  isTotal?: boolean;
  isSeparate?: boolean;
}

export interface RelatedLink {
  label: string;
  url: string;
}

export interface PrePostRow {
  item: string;
  before: string;
  after: string;
}

export interface CaseStudy {
  id: string;
  industry: IndustryTag;
  industryLabel: string;
  services: ServiceTag[];
  clientDescriptor: string;
  collapsedMetrics: KeyMetric[];
  outcomeStatement: string;
  clientSection: string;
  challengeHeadline?: string;
  challengeSection: string[];
  challengeBlocks?: ChallengeBlock[];
  whatWeFoundSection: string[];
  whatWeDidIntro: string;
  whatWeDidBullets: string[];
  prePostComparison?: PrePostRow[];
  resultStreams?: ResultStream[];
  resultsSection: string[];
  expandedMetrics: KeyMetric[];
  relatedLinks?: RelatedLink[];
  pullQuote?: string;
}

export const INDUSTRY_FILTERS: { id: IndustryTag; label: string }[] = [
  { id: 'all', label: 'All industries' },
  { id: 'food-beverage', label: 'Food & beverage' },
  { id: 'manufacturing', label: 'Manufacturing' },
  { id: 'building-materials', label: 'Building materials' },
  { id: 'beauty-cosmetics', label: 'Beauty & cosmetics' },
];

export const CASE_STUDIES: CaseStudy[] = [

  // ─────────────────────────────────────────────────────────────────────────
  // CASE STUDY A — Building Materials Distributor ($7M spend, $2M savings)
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: 'building-materials-distributor',
    industry: 'building-materials',
    industryLabel: 'Building Materials',
    services: ['Contract Negotiation', 'Parcel Audit', 'Carrier Mix', 'Service Optimization'],
    clientDescriptor: 'National building materials distributor, $7M annual parcel spend, 12 distribution centers',
    collapsedMetrics: [
      { label: 'Annual Savings', value: '$2,000,000' },
      { label: 'Cost Reduction', value: '30%' },
      { label: 'Savings Streams', value: '4' },
    ],
    outcomeStatement:
      'Four simultaneous workstreams — competitive carrier renegotiation, dimensional weight restructuring, a new volume rebate, and ongoing invoice audit — delivered $2M in first-year savings on a $7M shipping spend.',

    clientSection:
      'A national building materials distributor operating across 12 distribution centers, with approximately $7M in annual parcel spend. The company ships heavy, oversized product — including structural panels, fastener systems, and installation hardware — to contractors, building supply dealers, and big-box retail locations across the U.S. FedEx served as the primary carrier at roughly 65% of volume, with UPS handling the remaining 35%. Neither contract had been substantively renegotiated in over four years, during which time the company\'s shipping spend had more than doubled.',

    challengeSection: [],
    challengeBlocks: [
      {
        headline: 'A contract that hadn\'t kept pace with their volume',
        paragraphs: [
          'The company\'s carrier agreements had been negotiated when their parcel spend was roughly half its current level. The discount structure, weight break terms, and surcharge pricing reflected that earlier profile — not the leverage that comes with $7M in annual committed spend. At their current volume, they had crossed multiple industry thresholds that routinely unlock better terms. Their carriers had no incentive to proactively revise the agreements, and the internal team managing logistics had no benchmark data to know how far the gap had grown.',
        ],
      },
      {
        headline: 'Surcharge exposure compounding with scale',
        paragraphs: [
          'Building materials create disproportionate exposure to dimensional weight pricing, additional handling fees, and oversize surcharges. At $7M in total spend, even a modest reduction in the per-package rate applied to those surcharges represents significant dollars annually. The dimensional weight divisor — one of the most impactful and negotiable elements of any carrier contract for shippers with this product profile — had never been addressed. The company was using the carrier default (139), while shippers at their spend level routinely achieve divisors of 150–166.',
          'Additionally, no systematic invoice auditing was in place. Billing errors, late delivery refunds, and misapplied surcharges were accumulating undetected across thousands of monthly shipments.',
        ],
      },
    ],

    whatWeFoundSection: [
      'Both FedEx and UPS discounts were materially below market for a shipper at this volume and product profile. Ground rate discounts were running approximately 17 points below what comparable shippers were receiving. The dimensional weight divisor had never been negotiated — the company was at the carrier default of 139, while the market rate at their spend level is 150–166.',
      'Residential surcharges and additional handling fees — the two largest accessorial cost drivers for this shipping profile — had been accepted at or near standard rates. Several high-frequency services had no discount applied at all. The company also had no rebate structure in place despite exceeding the minimum annual spend threshold that triggers volume incentive eligibility.',
      'A systematic review of FedEx and UPS invoices revealed over $380,000 in annual billing errors and unrecovered late delivery refund credits — costs that had been accumulating unnoticed for years.',
    ],

    whatWeDidIntro:
      'TruParcel opened simultaneous competitive negotiations with both FedEx and UPS — presenting each carrier with' +
        ' full visibility into the client\'s shipping profile, the live competitive process underway, and the volume commitment available to the carrier that earned the primary business. Neither carrier had previously faced a real alternative in this relationship. The competitive dynamic produced significantly more aggressive offers than either had tendered before. In parallel, we restructured the carrier mix to give the winning primary carrier a clear volume incentive while maintaining genuine competitive pressure on the secondary account. Invoice auditing across both carriers began immediately and ran concurrently throughout the engagement.',
    whatWeDidBullets: [
      'Opened simultaneous competitive bid between FedEx and UPS',
      'Renegotiated ground rate discounts to market level for $7M+ spend',
      'Increased dimensional weight divisor from 139 to 166',
      'Secured negotiated discounts on additional handling and oversize surcharges',
      'Negotiated residential delivery surcharge reduction across both carrier accounts',
      'Restructured carrier mix to establish volume incentive for primary carrier',
      'Established volume rebate threshold — $125,000 annual rebate',
      'Implemented continuous invoice audit program across FedEx and UPS',
    ],

    prePostComparison: [
      { item: 'Ground Base Rate Discount', before: '~35%', after: '~52%' },
      { item: 'Residential Delivery Surcharge', before: '$5.95 / pkg', after: '$3.85 / pkg' },
      { item: 'Dimensional Weight Divisor', before: '139 (carrier default)', after: '166 (negotiated)' },
      { item: 'Additional Handling Discount', before: 'None', after: 'Negotiated rate applied' },
      { item: 'Annual Volume Rebate', before: 'None', after: '$125,000 / yr' },
      { item: 'Invoice Audit & Refund Recovery', before: '$0', after: '$380,000 / yr' },
    ],

    resultStreams: [
      { label: 'Contract renegotiation (FedEx + UPS)', value: '$1,125,000' },
      { label: 'Volume rebate', value: '$125,000' },
      { label: 'Parcel audit & billing error recovery', value: '$380,000' },
      { label: 'Carrier mix & service optimization', value: '$370,000' },
      { label: 'Total first-year savings', value: '$2,000,000', isTotal: true },
    ],
    resultsSection: [
      'Four simultaneous workstreams — each running independently, each contributing to the total, none of them dependent on the others.',
      'The contract renegotiation was the single largest savings event this company had seen in over a decade. The dimensional weight divisor improvement from 139 to 166 addressed a structural cost driver applying to virtually every package in the network. The residential and additional handling surcharge reductions — targeted precisely at the cost characteristics of what this company ships — produced a further step-change in cost per package. The volume rebate introduced a guaranteed annual return that didn\'t exist before. The audit program recovered billing errors and service failure credits that had been accumulating unnoticed for years.',
      'Total across 12 months: $2,000,000 — a 30% reduction on $7M in annual spend, across four independent savings streams.',
    ],

    expandedMetrics: [
      { label: 'Annual Savings', value: '$2,000,000' },
      { label: 'Cost Reduction', value: '30%', sub: 'of annual parcel spend' },
      { label: 'Annual Parcel Spend', value: '$7M' },
      { label: 'Savings Streams', value: '4', sub: 'independent workstreams' },
    ],

    pullQuote:
      '"We hadn\'t seriously renegotiated in four years. We assumed there was some room — but not $2M worth. The fact that it came from four different directions made it clear this wasn\'t a one-time event."',

    relatedLinks: [
      { label: 'Rate Negotiation', url: '/services/rate-negotiation' },
      { label: 'Refund Auditing', url: '/services/refund-auditing' },
      { label: 'Shipping Strategy', url: '/services/shipping-strategy' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // CASE STUDY C — Cosmetics D2C ($4M spend, $1.2M savings + $150K rebate)
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: 'cosmetics-dtc',
    industry: 'beauty-cosmetics',
    industryLabel: 'Beauty & Cosmetics',
    services: ['Contract Negotiation', 'Parcel Audit', 'Rebate Recovery'],
    clientDescriptor: 'Fast-growth cosmetics D2C brand, $4M annual parcel spend, nearly all residential',
    collapsedMetrics: [
      { label: 'Annual Savings', value: '$1,200,000' },
      { label: 'Volume Rebate', value: '$150,000' },
      { label: 'Cost Reduction', value: '30%' },
    ],
    outcomeStatement:
      '$1.2M in direct savings plus a $150K volume rebate the company didn\'t know they qualified for — delivered by renegotiating a contract written for a company one-quarter their current size.',

    clientSection:
      'A fast-growing cosmetics and personal care brand selling direct-to-consumer through their own e-commerce platform and several national retail partnerships. The company had scaled from under $1M to over $4M in annual parcel spend in less than three years — driven by aggressive customer acquisition, influencer-led growth, and the expansion of their SKU catalog. Nearly all shipments were residential, with packages averaging 1–2 lbs shipping predominantly via ground service to 48 contiguous states. The pace of growth had outrun the company\'s carrier contract by a significant margin.',

    challengeSection: [],
    challengeBlocks: [
      {
        headline: 'A contract written for a company they no longer were',
        paragraphs: [
          'The company\'s carrier agreement had been negotiated when their shipping volume was a fraction of its current size. The discount tiers, minimum commitments, and surcharge terms were calibrated for a shipper spending roughly $1M per year. At $4M, they had crossed multiple thresholds that routinely unlock meaningfully better rates. Their carrier had not proactively revisited the agreement — and the company had no way to know how far their leverage had grown without benchmark data from the market.',
        ],
      },
      {
        headline: 'Volume rebates they had already earned — and never received',
        paragraphs: [
          'At $4M in annual spend, the company qualified for a volume incentive rebate program that carriers make available above certain spend thresholds — typically beginning around $2.5M. The company had been above that threshold for over a year. The rebate had never been introduced into their agreement. Carriers don\'t offer these proactively. Without someone negotiating specifically for them, the credits simply didn\'t exist.',
        ],
      },
    ],

    whatWeFoundSection: [
      'The carrier discount structure was calibrated for a $1M/year shipper. At $4M, the company was positioned to negotiate discounts 12–18 percentage points higher across most ground service categories — and more on residential-specific surcharges, which are the dominant per-package cost driver for any D2C operation.',
      'Residential delivery surcharges had been applied at or near standard rates for the entire life of the account — no residential-specific negotiation had ever taken place. For a company where virtually every shipment is a residential delivery, this was the single highest-impact cost driver in their model.',
      'A review of carrier invoices revealed a consistent pattern of late delivery refund credits that had never been claimed — approximately $200,000 in annual recoverable value sitting in the carrier\'s billing system, untouched.',
    ],

    whatWeDidIntro:
      'TruParcel renegotiated the company\'s carrier agreement from the ground up — using their current $4M volume as' +
        ' the primary leverage point and anchoring a multi-year rate structure against a realistic forward-looking volume trajectory based on their growth rate. The negotiation targeted residential delivery surcharges specifically, given their outsized impact on a D2C shipping profile. We introduced a volume rebate structure — including retroactive recovery of credits the company should have received in the prior contract year — and implemented a continuous invoice auditing program to recover late delivery refunds and billing errors on an ongoing basis.',
    whatWeDidBullets: [
      'Full contract renegotiation leveraging current $4M+ annual volume',
      'Improved ground rate discounts by 14–18 points across key service categories',
      'Secured residential delivery surcharge reduction across all residential shipments',
      'Introduced volume rebate structure with retroactive recovery for prior contract year',
      'Anchored multi-year rate structure to forward volume commitment',
      'Implemented continuous invoice audit program for late delivery and billing error recovery',
    ],

    resultStreams: [
      { label: 'Contract renegotiation (ground rates + residential surcharges)', value: '$750,000' },
      { label: 'Residential surcharge optimization', value: '$250,000' },
      { label: 'Parcel audit & billing error recovery', value: '$200,000' },
      { label: 'Total direct savings', value: '$1,200,000', isTotal: true },
      { label: 'Volume rebate (Year 1, incl. retroactive recovery)', value: '$150,000', isSeparate: true },
    ],
    resultsSection: [
      'The contract renegotiation addressed the most fundamental issue — the company was paying rates calibrated for a shipper one-quarter their size. Closing that gap alone represented the largest single improvement. The residential surcharge reductions compounded on top of that: in a model where every shipment is a residential delivery, even a modest per-package improvement across hundreds of thousands of annual shipments accumulates quickly.',
      'The volume rebate introduced a new revenue stream that had simply never existed. The retroactive recovery for the prior contract year — rebates the company had earned but not received — added immediate cash value beyond the ongoing annual benefit.',
      'The audit program captured $200,000 in late delivery and billing error credits that had been accumulating in the carrier\'s system, unclaimed.',
      'Total direct savings: $1,200,000 (30% cost reduction). Volume rebate: $150,000. Combined client value in Year 1: $1,350,000.',
    ],

    expandedMetrics: [
      { label: 'Annual Savings', value: '$1,200,000' },
      { label: 'Volume Rebate', value: '$150,000', sub: 'incl. retroactive recovery' },
      { label: 'Cost Reduction', value: '30%', sub: 'of annual parcel spend' },
      { label: 'Annual Parcel Spend', value: '$4M' },
    ],

    pullQuote:
      '"We didn\'t know we qualified for a rebate. We didn\'t know our residential rates were negotiable at this' +
        ' level. TruParcel found $1.35M in value in a contract we thought was competitive."',

    relatedLinks: [
      { label: 'Rate Negotiation', url: '/services/rate-negotiation' },
      { label: 'Refund Auditing', url: '/services/refund-auditing' },
      { label: 'Contract Analysis', url: '/services/contract-analysis' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // CASE STUDY B — Window Coverings Manufacturer ($1M spend, $280K savings)
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: 'window-coverings-manufacturer',
    industry: 'manufacturing',
    industryLabel: 'Manufacturing',
    services: ['Contract Negotiation', 'Declared Value Optimization'],
    clientDescriptor: 'Custom window coverings manufacturer, $1M annual parcel spend, high declared value shipments',
    collapsedMetrics: [
      { label: 'Annual Savings', value: '$280,000' },
      { label: 'Cost Reduction', value: '28%' },
      { label: 'Project Length', value: '12 months' },
    ],
    outcomeStatement:
      'Replacing carrier-rate declared value coverage with a third-party cargo insurance program — combined with a full contract renegotiation — delivered $280K in annual savings on a spend profile most carriers assume is non-negotiable.',

    clientSection:
      'A window coverings manufacturer producing custom-fabricated blinds, shades, shutters, and drapery hardware. Products are high-value and custom-built to order — each piece sized, finished, and configured to a specific customer specification, making replacement on loss or damage both time-consuming and costly. Annual parcel spend of approximately $1M, with the majority of shipments directed to residential customers and interior design dealers. Most shipments carry declared value coverage due to the custom, non-replaceable nature of the product.',

    challengeSection: [],
    challengeBlocks: [
      {
        headline: 'The cost of protecting what you ship',
        paragraphs: [
          'Custom window coverings can\'t be easily replaced. Each order is unique — fabricated to specific measurements, finishes, and hardware specifications. The company had long treated carrier-provided declared value coverage as a non-negotiable cost of doing business: if something ships with declared value, you pay the carrier\'s rate. What had never been evaluated was whether the carrier\'s declared value product was the right solution at the right price — or simply the default that had never been questioned.',
          'The company was paying approximately $85,000 per year in carrier declared value fees at standard rates. Third-party cargo insurance — which provides equivalent or broader claims coverage, with a simpler claims process — was available in the market at roughly 20–25% of that cost. The difference had been invisible because no one had looked.',
        ],
      },
      {
        headline: 'A contract built for smaller volume',
        paragraphs: [
          'The UPS agreement had been negotiated several years earlier and had not been revisited as the company\'s dealer network expanded and their residential direct-ship volume grew. The rate structure reflected their earlier profile — lower weight break discounts, minimal residential surcharge negotiation, and no revisit of accessorial pricing despite meaningful volume growth. The contract had not been competitive for some time.',
        ],
      },
    ],

    whatWeFoundSection: [
      'Carrier declared value coverage was costing approximately $85,000 per year — billed at the standard carrier rate of approximately 0.9% of declared value per shipment. Third-party cargo insurance was available for the same coverage profile at a cost of $17,000–$20,000 annually. The $65,000+ difference was a pure insurance arbitrage that had been unexamined for years.',
      'The UPS contract had meaningful room to improve on the weight breaks that concentrated most of their volume — particularly in the 5–15 lb range — and on residential delivery surcharges applied to dealer and direct-to-consumer shipments. Accessorial pricing on several high-frequency charge types had not been negotiated at all.',
    ],

    whatWeDidIntro:
      'TruParcel introduced a third-party cargo insurance program that replaced carrier-provided declared value coverage' +
        ' across the company\'s full shipping volume. The program provided equivalent coverage — with a more straightforward claims process and no per-shipment declared value fee at carrier rates — at approximately 22% of the prior annual cost. Alongside the insurance transition, we renegotiated the UPS contract to reflect the company\'s current volume and product profile, concentrating improvements on the weight breaks and surcharge categories that had the highest impact on their per-shipment economics.',
    whatWeDidBullets: [
      'Replaced carrier declared value coverage with third-party cargo insurance program',
      'Reduced insurance cost by more than 75% while maintaining equivalent coverage',
      'Renegotiated UPS contract to reflect current volume and shipping profile',
      'Improved discounts on 5–15 lb weight break range',
      'Secured residential delivery surcharge reduction for dealer and D2C shipments',
      'Reviewed and cleaned up accessorial surcharge pricing on high-frequency charge types',
    ],

    resultStreams: [
      { label: 'Declared value insurance replacement', value: '$67,000' },
      { label: 'Contract renegotiation (rates + weight breaks)', value: '$181,000' },
      { label: 'Surcharge optimization', value: '$32,000' },
      { label: 'Total first-year savings', value: '$280,000', isTotal: true },
    ],
    resultsSection: [
      'The declared value insurance replacement was the most immediately visible change — and the one the company had least anticipated. A cost that had been treated as a structural feature of their shipping operation turned out to be the most negotiable line on their carrier invoice. Moving from carrier-rate declared value to a third-party cargo insurance program saved $67,000 annually on a line item that had been unexamined for years.',
      'The contract renegotiation addressed the underlying rate structure — improving discounts on the weight breaks that carried most of their volume, and reducing residential surcharges that had been applying at near-standard rates to dealer and consumer shipments.',
      'Combined, the insurance optimization, rate improvements, and surcharge reductions reduced the company\'s effective cost per shipment by 28% — without any change to their carrier relationship, service levels, or shipping volume.',
    ],

    expandedMetrics: [
      { label: 'Annual Savings', value: '$280,000' },
      { label: 'Cost Reduction', value: '28%', sub: 'of annual parcel spend' },
      { label: 'Annual Parcel Spend', value: '$1M' },
      { label: 'Insurance Cost Reduction', value: '>75%', sub: 'declared value to cargo policy' },
    ],

    pullQuote:
      '"We\'d been paying carrier rates for declared value on every shipment for years. TruParcel showed us an alternative we didn\'t know existed — and then rebuilt our contract on top of it. The combination was more impactful than we expected."',

    relatedLinks: [
      { label: 'Contract Analysis', url: '/services/contract-analysis' },
      { label: 'Rate Negotiation', url: '/services/rate-negotiation' },
      { label: 'Shipping Strategy', url: '/services/shipping-strategy' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // CASE STUDY 1 — National Fast-Food Chain
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: 'fast-food-chain',
    industry: 'food-beverage',
    industryLabel: 'Food & Beverage',
    services: ['Contract Negotiation', 'Shipping Cost Analysis'],
    clientDescriptor: 'National fast-food chain, 3,000+ locations across the U.S.',
    collapsedMetrics: [
      { label: 'Annual Savings', value: '$923,592' },
      { label: 'Cost Reduction', value: '12%' },
      { label: 'Project Length', value: '12 months' },
    ],
    outcomeStatement:
      'Negotiated a UPS contract covering both existing B2B volume and a new e-commerce rollout — delivering $923K in total savings across two distinct workstreams.',

    clientSection:
      'A national fast-food chain operating more than 3,000 locations across the United States, with a large distribution operation historically focused on B2B shipments from a central distribution center to franchisee locations. The company was preparing to launch a branded merchandise line — their first significant consumer-facing e-commerce operation — which would require a fundamentally different approach to parcel shipping than anything in their existing carrier agreement.',

    challengeHeadline: 'A contract built for B2B — not for what was coming',
    challengeSection: [
      'The company\'s existing UPS discounts were functional for their current distribution model but had not been designed with residential shipping in mind. As a B2B-focused operation, their carrier agreement reflected that — volume discounts weighted toward commercial deliveries, with little consideration for the residential surcharges, last-mile fees, and dimensional weight dynamics that would define their e-commerce shipments.',
      'The upcoming merchandise rollout was set to be virtually 100% residential. Without a contract restructured around that reality, the profitability of the entire e-commerce initiative was at risk before a single package shipped. The company knew their discounts could be better — but they didn\'t know by how much, and they had no way to calculate what they would need to charge for shipping to break even on each SKU.',
    ],

    whatWeFoundSection: [
      'The existing UPS agreement left significant room for improvement on the B2B side — but the more immediate issue was structural. The contract contained no meaningful discounts on residential delivery surcharges, which would become the dominant cost driver the moment the merchandise line launched. Without addressing this before the rollout, every residential shipment would be billed at or near standard rates — eroding margin on a product line that wasn\'t yet generating volume to offset those costs.',
      'Beyond the contract gaps, the company had no framework for projecting per-SKU shipping costs across their distribution footprint. Without that, setting a flat-rate shipping charge for their e-commerce shopping cart was guesswork. A rate set too high would suppress conversions. A rate set too low would make every order a loss.',
    ],

    whatWeDidIntro:
      'TruParcel renegotiated the company\'s UPS agreement to address both their current B2B shipping profile and the projected residential volume from the merchandise rollout — simultaneously. Rather than treating these as two separate negotiations, we structured a single agreement that gave UPS visibility into the upcoming volume commitment in exchange for meaningful concessions on both channels. In parallel, we built a per-SKU shipping cost model using the company\'s weight and packaging data combined with a projected delivery distribution based on the nationwide density of their store locations — giving them the data they needed to set a defensible flat-rate shipping charge before the first order was placed.',
    whatWeDidBullets: [
      'Renegotiated UPS discounts across existing B2B volume',
      'Secured residential delivery-focused discounts ahead of e-commerce launch',
      'Modeled per-SKU shipping cost projections based on store location density',
      'Calculated recommended flat-rate shipping charge for shopping cart platform',
    ],

    resultsSection: [
      'The renegotiated UPS contract delivered approximately $450,000 in shipping savings on the company\'s existing B2B volume in the first 12 months — a near-15% reduction on a spend profile that had previously seemed difficult to move. The remaining $473,592 in total savings came from the e-commerce side, where the combination of newly negotiated residential discounts and accurate cost modeling meant the merchandise rollout launched on solid financial footing.',
      'The per-SKU cost estimate — built from projected store density distribution and the new contract rates — came within 2% of the actual cost per package once the e-commerce operation was running. That level of accuracy allowed the company to set a flat-rate shipping charge with confidence before a single order shipped.',
      'Total savings across both workstreams: $923,592.',
    ],

    expandedMetrics: [
      { label: 'Annual Savings', value: '$923,592' },
      { label: 'Cost Reduction', value: '12%', sub: 'of total parcel spend' },
      { label: 'Project Length', value: '12 months' },
      { label: 'Cost Estimate Accuracy', value: 'Within 2%', sub: 'projected vs. actual' },
    ],

    pullQuote:
      '"We were walking into a major e-commerce launch without knowing what it was going to cost us to ship. TruParcel gave us a contract that worked for both sides of our business — and a number we could actually plan around."',

    relatedLinks: [
      { label: 'Contract Analysis', url: '/services/contract-analysis' },
      { label: 'Rate Negotiation', url: '/services/rate-negotiation' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // CASE STUDY 2 — Midwest Furniture Manufacturer
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: 'furniture-manufacturer',
    industry: 'manufacturing',
    industryLabel: 'Manufacturing',
    services: ['Contract Negotiation', 'Parcel Audit', 'Carrier Mix'],
    clientDescriptor: 'Midwest custom cabinetry manufacturer, 250+ employees, founded 1982',
    collapsedMetrics: [
      { label: 'Annual Savings', value: '$477,007' },
      { label: 'Cost Reduction', value: '31%' },
      { label: 'Project Length', value: '12 months' },
    ],
    outcomeStatement:
      'Introduced competitive carrier bidding that shifted 75% of volume to FedEx — delivering 21% additional savings on top of the 5% the client had already negotiated themselves.',

    clientSection:
      'A custom cabinetry and furniture manufacturer based in the Midwest, in operation since 1982 with more than 250 employees. The company distributes throughout the U.S. with approximately two-thirds of shipments going to commercial locations. Ground service accounts for the overwhelming majority of their shipping volume. Prior to engaging TruParcel, the company had been shipping primarily with UPS and had recently renegotiated their contract independently.',

    challengeHeadline: 'Close to the ceiling — but not there yet',
    challengeSection: [
      'This was not a company that had ignored its shipping costs. The operations team had already renegotiated their UPS contract and achieved a 5% improvement — a real result that reflected genuine effort. Packaging had been mostly optimized with billed weight aligned to scale weight. Most of the obvious excess had been addressed.',
      'The problem was that without market benchmarks, there was no way to know how far the conversation could have gone. A 5% improvement over a previous rate is not the same as a competitive rate. The team had negotiated without knowing what companies at their volume and profile were actually paying — and the gap between what they achieved and what was achievable turned out to be significant.',
    ],

    whatWeFoundSection: [
      'The UPS contract had room to move — particularly on heavier weight breaks, where the discounts were below market for a shipper at their volume level. Dimensional surcharges had not been negotiated at all, leaving a meaningful cost driver at standard rates. Several services were entirely undiscounted despite being used regularly.',
      'The more significant finding was structural: the company had been negotiating exclusively with UPS, which eliminated the competitive tension that is one of the most powerful tools in any carrier negotiation. UPS had no reason to offer their best terms when there was no credible alternative on the table.',
    ],

    whatWeDidIntro:
      'TruParcel opened the bidding process to both UPS and FedEx — presenting both carriers with the full picture of the company\'s shipping profile and creating the competitive dynamic that had been missing from previous negotiations. The client was encouraged to remain genuinely open to a carrier shift or a change in volume distribution, which gave both carriers a real reason to offer their most competitive terms. During the negotiation process, the client also updated their order management system to a best-way routing model that factored in both transit time and cost — making future carrier decisions systematic rather than default. Following the negotiation, TruParcel began auditing both UPS and FedEx invoices to recover billing errors and service failure refunds on an ongoing basis.',
    whatWeDidBullets: [
      'Introduced competitive bidding between UPS and FedEx',
      'Improved discounts on heavier weight breaks',
      'Secured market-appropriate discounts on dimensional surcharges',
      'Identified and discounted previously unaddressed services',
      'Implemented ongoing parcel audit across both carrier accounts',
      'Supported OMS update to best-way routing logic',
    ],

    resultsSection: [
      'FedEx responded to the competitive process with significantly more aggressive terms and became the primary carrier — taking on 75% of the company\'s volume. UPS retained 25% of the volume under a revised agreement that preserved all prior discounts despite the substantial reduction in tendered volume.',
      'The combined result was a 21.2% reduction in total shipping costs on top of the 5% the company had already achieved — bringing the total improvement to more than 26% from their original baseline. Over the first 12 months of the new agreements, the company saved $167,356 on transportation costs alone. Ongoing parcel auditing across both accounts added thousands of dollars in annual refund recovery, bringing total first-year savings to $477,007.',
    ],

    expandedMetrics: [
      { label: 'Annual Savings', value: '$477,007' },
      { label: 'Cost Reduction', value: '31%', sub: 'of total parcel spend' },
      { label: 'Additional Savings', value: '21.2%', sub: 'on top of self-negotiated rate' },
      { label: 'Project Length', value: '12 months' },
    ],

    pullQuote:
      '"We thought we\'d already gotten what we could out of our UPS contract. TruParcel showed us what we\'d left on the table — and then went and got it."',

    relatedLinks: [
      { label: 'Rate Negotiation', url: '/services/rate-negotiation' },
      { label: 'Refund Auditing', url: '/services/refund-auditing' },
      { label: 'Carrier Guides', url: '/resources/carrier-guides' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // CASE STUDY 3 — Building Materials Supplier
  // ─────────────────────────────────────────────────────────────────────────
  {
    id: 'building-materials-manufacturer',
    industry: 'building-materials',
    industryLabel: 'Building Materials',
    services: ['Contract Negotiation', 'Parcel Audit', 'Service Optimization'],
    clientDescriptor: '70+ year-old building materials supplier, $1.2M annual parcel spend',
    collapsedMetrics: [
      { label: 'Annual Savings', value: '$375,000' },
      { label: 'Cost Reduction', value: '31%' },
      { label: 'Project Length', value: '12 months' },
    ],
    outcomeStatement:
      'Contract negotiation, billing error recovery, and service optimization each delivered independent savings streams — totaling $375K in the first year across three distinct levers.',

    clientSection:
      'A leading building materials supplier with more than 70 years in operation, serving commercial, agricultural, and residential markets. The company distributes nationally — including through major big-box home improvement retailers — and spends approximately $1.2M annually on parcel shipping, with 90% of that volume tendered to FedEx.',

    challengeSection: [],
    challengeBlocks: [
      {
        headline: 'High costs from product characteristics',
        paragraphs: [
          'The company\'s product lines include large, heavy items — a profile that creates disproportionate exposure to FedEx\'s dimensional weight pricing, additional handling surcharges, and oversize charges. These cost drivers were not a symptom of poor contract management — they were structural features of what the company ships. The question was how much of that exposure was genuinely unavoidable, and how much was negotiable or reducible through smarter service selection.',
        ],
      },
      {
        headline: 'Controllable waste hiding in the invoices',
        paragraphs: [
          'Beyond the rate and terms issues, the company\'s FedEx invoices contained billing errors and service selection inefficiencies that were generating costs unrelated to their negotiated rates. These were not visible without systematic invoice review — and the volume of shipments made manual review impractical. The result was a steady accumulation of recoverable costs that had gone unaddressed.',
        ],
      },
    ],

    whatWeFoundSection: [
      'The FedEx contract had significant room to improve on the specific cost drivers that mattered most for this client\'s shipping profile. Heavier weight breaks — where much of their volume concentrated — were discounted below market. Dimensional surcharges had not been addressed in proportion to their impact on total cost. Several services used regularly had no negotiated discount applied at all.',
      'Beyond the contract, invoice review revealed a pattern of late delivery refunds that had never been claimed, invalid surcharge applications, and a systematic service selection issue: the company was using FedEx Ground for residential deliveries rather than FedEx Home Delivery — a routing decision that was generating misdeliveries and unnecessary cost.',
    ],

    whatWeDidIntro:
      'The negotiation focused specifically on the cost drivers that had the highest impact for a shipper with this product profile — large, heavy items with significant surcharge exposure. Rather than pursuing broad across-the-board improvements, we targeted the specific elements of the FedEx contract where the gap between current terms and market terms was largest. At the same time, TruParcel began auditing FedEx invoices systematically — recovering late delivery refunds, disputing invalid charges, and identifying the service selection issue with residential ground routing.',
    whatWeDidBullets: [
      'Adjusted contract rates to market pricing for this shipping profile',
      'Improved discounts on heavier weight breaks',
      'Secured market-appropriate discounts on dimensional surcharges',
      'Removed service failure guarantee waivers — reinstating refund entitlements',
      'Added discounts to previously unaddressed services',
      'Implemented ongoing invoice audit for billing error recovery',
      'Optimized residential delivery service selection — FedEx Ground to Home Delivery',
    ],

    resultStreams: [
      { label: 'Contract negotiation', value: '$169,000' },
      { label: 'Parcel audit recovery', value: '$120,000' },
      { label: 'Service optimization & efficiencies', value: '$86,000' },
      { label: 'Total first-year savings', value: '$375,000', isTotal: true },
    ],
    resultsSection: [
      'Three distinct workstreams each delivered independent savings — none of them dependent on the others, all of them running simultaneously.',
      'The contract negotiation addressed the structural cost drivers — improving rates on the weight breaks and surcharges that had been generating the most exposure. The audit recovered billing errors and service failure credits that had been accumulating unnoticed. The service optimization work reduced misdeliveries and eliminated a systemic routing decision that had been adding cost on every residential shipment.',
    ],

    expandedMetrics: [
      { label: 'Annual Savings', value: '$375,000' },
      { label: 'Cost Reduction', value: '31%', sub: 'of total parcel spend' },
      { label: 'Annual Parcel Spend', value: '$1.2M' },
      { label: 'Project Length', value: '12 months' },
    ],

    pullQuote:
      '"We knew our FedEx costs were high — we just assumed it was the nature of what we ship. TruParcel found $375,000 in the first year alone, across three different areas we hadn\'t fully addressed."',

    relatedLinks: [
      { label: 'Rate Negotiation', url: '/services/rate-negotiation' },
      { label: 'Refund Auditing', url: '/services/refund-auditing' },
      { label: 'Shipping Strategy', url: '/services/shipping-strategy' },
      { label: 'Carrier Guides', url: '/resources/carrier-guides' },
    ],
  },
];
