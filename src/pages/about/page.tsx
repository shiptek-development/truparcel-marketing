import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import NavBar from '../home/components/NavBar';
import Footer from '../home/components/Footer';
import { brand } from '@/config/brand';

const TEAM = [
  {
    name: 'James Matthews',
    title: 'EVP of Operations',
    bio: 'James has spent more than 30 years in the parcel and supply chain industry — long enough to have negotiated contracts from both sides of the table and to understand exactly how carrier pricing is structured at every level. He brings that depth to every TruParcel engagement, leading the operational side of the business with a focus on analysis, negotiation strategy, and the kind of industry knowledge that takes decades to build. James is the reason TruParcel exists — he had the expertise, and Mike convinced him it was time to use it differently.',
    detail: null as string | null,
    linkedin: null as string | null,
    photo: '/assets/team-james-matthews.jpg',
    altText: 'James Matthews, EVP of Operations at TruParcel',
  },
  {
    name: 'Mike Hooghkirk',
    title: 'EVP of Sales',
    bio: 'Mike has more than 20 years of experience in sales and business development, with a track record of building national-level client relationships across complex service categories. He co-founded TruParcel because he believed — and still believes — that businesses of all sizes deserve access to the kind of logistics expertise that has historically been reserved for the largest shippers. Mike leads the client relationship side of the business and is the person most likely to pick up the phone when you call.',
    detail: null as string | null,
    linkedin: null as string | null,
    photo: '/assets/team-mike-hooghkirk.jpg',
  },
  {
    name: 'Todd Wallin',
    title: 'EVP of Finance',
    bio: 'Todd brings something most logistics consultants don\'t have — the perspective of someone who has sat on the other side of the table as a business owner. With more than 20 years of experience running businesses in the printing, packaging, and promotional items industries, Todd understands what it actually costs to run a lean operation and what it feels like when shipping expenses erode margin. He came to TruParcel through Mike, and his background as an international sourcing specialist and experienced negotiator makes him one of the most practically useful people in the room when a contract conversation gets complicated.',
    detail: null as string | null,
    linkedin: null as string | null,
    photo: '/assets/team-todd-wallin.jpg',
    objectFit: 'cover' as const,
  },
  {
    name: 'Josue Tello',
    title: 'VP of Product & Engineering',
    bio: 'Josue is the reason TruParcel\'s platform can do at scale what most audit companies do manually. With more than 15 years of experience across cloud architecture and SaaS product development, he brings the rare combination of deep technical ability and product strategy — the skill set that turns a process into a system. He has led cross-functional teams through complex platform builds and product launches, and at TruParcel he is responsible for making sure the technology behind every client engagement is fast, accurate, and continuously improving.',
    detail: null as string | null,
    linkedin: null as string | null,
    photo: '/assets/team-josue-tello.jpg',
  },
];

const VALUES = [
  {
    icon: 'ri-funds-line',
    headline: 'We only earn when you save.',
    text: "TruParcel's fee structure is tied entirely to the savings we generate. If we don't find savings, you don't pay. This isn't a marketing position — it's the structure we chose when we built the company because we believe it's the only model that keeps our incentives genuinely aligned with yours.",
  },
  {
    icon: 'ri-user-star-line',
    headline: 'You get the owners — not a ticket queue.',
    text: "Every TruParcel client has a direct line to the people who built this company. When something comes up — a carrier dispute, a contract question, a renewal deadline — you have someone to call who knows your account and has the authority to act. That's not a feature we added. It's how we decided to operate from day one.",
  },
  {
    icon: 'ri-eye-line',
    headline: 'Honest analysis over comfortable answers.',
    text: "If your contract is in good shape, we'll tell you. If the opportunity is smaller than you hoped, we'll tell you that too. A performance-based model only works if the analysis is honest — and we'd rather lose an engagement than overstate what's possible and underdeliver.",
  },
  {
    icon: 'ri-compass-3-line',
    headline: 'We don\u2019t simplify parcel logistics. We navigate it.',
    text: "Carrier contracts are complex. Surcharge structures change constantly. Billing errors require documentation and deadlines. We don't believe in hiding that complexity behind a simple pitch — we believe in being the team that understands it well enough that you don't have to. That's what \"partner\" means to us.",
  },
  {
    icon: 'ri-shake-hands-line',
    headline: 'Logistics is a relationship business.',
    text: 'We have three offices and we are happy to meet in person. We know our clients by name, by shipping' +
        ' profile, and by the challenges their business is facing. We built this company in part because' +
        ' small and mid-size businesses deserve the same caliber of logistics expertise that Fortune 500 companies have access to. That belief shapes every engagement we take on.',
  },
];

const LOCATIONS = [
  {
    city: 'Fullerton',
    state: 'CA',
    stateFull: 'California',
    context: 'Our West Coast home — serving clients across California and the broader western U.S.',
    address: null as string | null,
    icon: 'ri-map-pin-2-line',
  },
  {
    city: 'Minneapolis',
    state: 'MN',
    stateFull: 'Minnesota',
    context: 'Our Midwest hub — central to the country and close to many of our manufacturing and distribution clients.',
    address: null as string | null,
    icon: 'ri-building-4-line',
  },
  {
    city: 'Boise',
    state: 'ID',
    stateFull: 'Idaho',
    context: 'Our Pacific Northwest presence — serving clients across the Mountain West and Pacific Northwest regions.',
    address: null as string | null,
    icon: 'ri-map-pin-2-line',
  },
];

const SCHEMA_ORG = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://truparcel.com' },
        { '@type': 'ListItem', position: 2, name: 'About', item: 'https://truparcel.com/about' },
      ],
    },
    {
      '@type': 'Organization',
      '@id': 'https://truparcel.com/#organization',
      name: 'TruParcel',
      url: 'https://truparcel.com',
      logo: 'https://truparcel.com/assets/truparcel-logo.png',
      image: 'https://truparcel.com/assets/truparcel-logo.png',
      founders: [
        { '@type': 'Person', name: 'James Matthews' },
        { '@type': 'Person', name: 'Mike Hooghkirk' },
        { '@type': 'Person', name: 'Todd Wallin' },
      ],
            address: [
        { '@type': 'PostalAddress', addressLocality: 'Minneapolis', addressRegion: 'MN', addressCountry: 'US' },
        { '@type': 'PostalAddress', addressLocality: 'Fullerton', addressRegion: 'CA', addressCountry: 'US' },
        { '@type': 'PostalAddress', addressLocality: 'Boise', addressRegion: 'ID', addressCountry: 'US' },
      ],
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'customer service',
        telephone: '+1-844-774-4779',
        email: brand.email,
        areaServed: 'US',
      },
      description:
        'TruParcel is a parcel logistics optimization company offering refund auditing, contract analysis, rate negotiation, and shipping strategy for businesses spending $500K+ annually on parcel shipping.',
    },
    ...TEAM.map((m) => ({
      '@type': 'Person',
      name: m.name,
      jobTitle: m.title,
      image: `https://truparcel.com${m.photo}`,
      worksFor: { '@id': 'https://truparcel.com/#organization' },
      description: m.bio,
      ...(m.linkedin ? { sameAs: m.linkedin } : {}),
    })),
  ],
};

export default function AboutPage() {
  const navigate = useNavigate();
  const storyRef = useRef<HTMLDivElement>(null);
  const valuesRef = useRef<HTMLDivElement>(null);
  const teamRef = useRef<HTMLDivElement>(null);
  const locationsRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  const storyInView = useInView(storyRef, { once: true, margin: '-80px' });
  const valuesInView = useInView(valuesRef, { once: true, margin: '-80px' });
  const teamInView = useInView(teamRef, { once: true, margin: '-80px' });
  const locationsInView = useInView(locationsRef, { once: true, margin: '-80px' });
  const ctaInView = useInView(ctaRef, { once: true, margin: '-80px' });

  const handleAnchorNav = (hash: string) => {
    navigate('/', { state: { scrollTo: hash } });
  };

  return (
    <div className="w-full min-h-screen bg-white">
      {/* SEO head tags — React 19 native hoisting */}
      <title>About TruParcel — The Team Behind the Savings | TruParcel</title>
      <meta
        name="description"
        content="Meet the team behind TruParcel — logistics professionals with 30+ years of industry experience who built a company around one belief: businesses deserve to know what their parcel spend is actually costing them."
      />
      <meta name="keywords" content="TruParcel team, parcel logistics experts, shipping optimization consultants" />
      <meta property="og:title" content="About TruParcel — The Team Behind the Savings" />
      <meta
        property="og:description"
        content="Meet the team behind TruParcel — logistics professionals with 30+ years of industry experience who built a company around one belief: businesses deserve to know what their parcel spend is actually costing them."
      />
      <meta property="og:type" content="website" />
      <script type="application/ld+json">{JSON.stringify(SCHEMA_ORG)}</script>

      <NavBar />

      {/* ── SECTION 1: PAGE HEADER ── */}
      <section
        className="relative pt-28 pb-24 overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #1D3540 0%, #2E4F5F 60%, #26434F 100%)' }}
      >
        <div
          className="absolute inset-0 z-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'repeating-linear-gradient(0deg, transparent, transparent 39px, rgba(255,255,255,1) 40px), repeating-linear-gradient(90deg, transparent, transparent 39px, rgba(255,255,255,1) 40px)',
          }}
        />
        <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-xs font-semibold tracking-widest uppercase text-[#0F9ED9]">
              About Us
            </span>
            <h1
              className="mt-4 text-3xl sm:text-5xl lg:text-[3.4rem] font-bold text-white leading-tight"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              The People Behind the Savings
            </h1>
            <p className="mt-6 text-base sm:text-lg text-white/55 max-w-2xl mx-auto leading-relaxed">
              TruParcel was built by logistics professionals who spent decades watching businesses overpay for parcel shipping — and decided to do something about it. Here is who we are and why we built this.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ── SECTION 2: FOUNDING STORY ── */}
      <section className="py-24 bg-white" ref={storyRef}>
        <div className="max-w-5xl mx-auto px-6 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={storyInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <span className="text-xs font-semibold tracking-widest uppercase text-[#0F9ED9]">
              How We Started
            </span>
            <h2
              className="mt-4 text-2xl sm:text-3xl lg:text-4xl font-bold text-[#2E4F5F] leading-tight max-w-3xl"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              It started with a conversation between two people who thought businesses deserved better.
            </h2>
          </motion.div>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16 items-start">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={storyInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="lg:col-span-3 flex flex-col gap-6 text-[15px] text-gray-600 leading-[1.8]"
            >
              <p>
                James Matthews spent more than 20 years in the parcel and supply chain industry — long enough to understand exactly how carrier pricing works, where contracts leave money on the table, and how consistently businesses overpay without realizing it. He had the knowledge to help. What he needed was the push to do something with it. That push came from Mike Hooghkirk, who saw what James knew and believed it was too valuable to stay inside a corporate role. Mike didn&apos;t just encourage James — he committed to building it with him.
              </p>
              <p>
                Mike had worked with Todd Wallin before and knew what Todd brought — not just financial expertise but the perspective of someone who had run his own business, navigated the printing and packaging industry, and understood what it actually feels like to manage costs as an owner rather than an advisor. They brought Todd in. Over time, as TruParcel&apos;s platform grew in ambition, Josue Tello joined to lead the technology side — bringing the kind of engineering and product leadership that turns a service into a system.
              </p>
              <p>
                TruParcel was built on a straightforward belief: the complexity of parcel logistics shouldn&apos;t work against the businesses that depend on it. Carriers understand their own contracts better than most of their clients do. That imbalance costs businesses real money every year. TruParcel exists to close that gap.{' '}
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to="/services/invoice-auditing"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F9ED9] hover:underline cursor-pointer"
                >
                  <i className="ri-arrow-right-s-line" />
                  Refund auditing
                </Link>
                <Link
                  to="/services/contract-negotiation"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F9ED9] hover:underline cursor-pointer"
                >
                  <i className="ri-arrow-right-s-line" />
                  Contract analysis
                </Link>
                <Link
                  to="/services/contract-negotiation"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F9ED9] hover:underline cursor-pointer"
                >
                  <i className="ri-arrow-right-s-line" />
                  Rate negotiation
                </Link>
                <Link
                  to="/services/contract-negotiation"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F9ED9] hover:underline cursor-pointer"
                >
                  <i className="ri-arrow-right-s-line" />
                  Shipping strategy
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={storyInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.25 }}
              className="lg:col-span-2 flex flex-col gap-5"
            >
              <div className="rounded-lg overflow-hidden" style={{ height: 480 }}>
                <img
                  src="/assets/images/about-founding-01-25.webp"
                  alt="TruParcel founders discussing carrier contracts and logistics strategy"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="rounded-lg bg-[#F3F4F5] border border-gray-100 p-6">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <i className="ri-double-quotes-l text-[#0F9ED9] text-xl" />
                  </div>
                  <div>
                    <p className="text-sm text-[#2E4F5F] leading-relaxed font-medium">
                      The complexity of parcel logistics shouldn&apos;t work against the businesses that depend on it.
                    </p>
                    <p className="mt-2 text-xs text-gray-400">The belief TruParcel was built around</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── SECTION 3: HOW WE WORK ── */}
      <section className="py-24 bg-[#F3F4F5]" ref={valuesRef}>
        <div className="max-w-5xl mx-auto px-6 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={valuesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="mb-14"
          >
            <span className="text-xs font-semibold tracking-widest uppercase text-[#0F9ED9]">
              How We Work
            </span>
            <h2
              className="mt-4 text-2xl sm:text-3xl lg:text-4xl font-bold text-[#2E4F5F] leading-tight max-w-xl"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              A few principles we don&apos;t compromise on.
            </h2>
            <p className="mt-4 text-[15px] text-gray-500 max-w-2xl leading-relaxed">
              These aren&apos;t values we wrote for a website. They&apos;re the decisions we made when we built the company — about how we charge, how we show up, and what we&apos;re willing to say to a client.{' '}
              <button
                onClick={() => handleAnchorNav('#process')}
                className="text-[#0F9ED9] hover:underline cursor-pointer font-medium"
              >
                See how TruParcel works →
              </button>
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {VALUES.slice(0, 4).map((v, i) => (
              <motion.div
                key={v.headline}
                initial={{ opacity: 0, y: 24 }}
                animate={valuesInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="rounded-lg border border-gray-100 bg-white p-7 flex gap-5"
              >
                <div className="w-10 h-10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <i className={`${v.icon} text-[#0F9ED9] text-2xl`} />
                </div>
                <div>
                  <h3
                    className="text-sm font-bold text-[#2E4F5F]"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                  >
                    {v.headline}
                  </h3>
                  <p className="mt-2 text-sm text-gray-500 leading-relaxed">{v.text}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Fifth principle — full width */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={valuesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="mt-5 rounded-lg border border-gray-100 bg-white p-7 flex gap-5"
          >
            <div className="w-10 h-10 flex items-center justify-center flex-shrink-0 mt-0.5">
              <i className={`${VALUES[4].icon} text-[#0F9ED9] text-2xl`} />
            </div>
            <div>
              <h3
                className="text-sm font-bold text-[#2E4F5F]"
                style={{ fontFamily: "'Inter', sans-serif" }}
              >
                {VALUES[4].headline}
              </h3>
              <p className="mt-2 text-sm text-gray-500 leading-relaxed max-w-3xl">{VALUES[4].text}</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── SECTION 4: THE TEAM ── */}
      <section className="py-24 bg-white" ref={teamRef}>
        <div className="max-w-5xl mx-auto px-6 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={teamInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="mb-14"
          >
            <span className="text-xs font-semibold tracking-widest uppercase text-[#0F9ED9]">
              The Leadership Team
            </span>
            <h2
              className="mt-4 text-2xl sm:text-3xl lg:text-4xl font-bold text-[#2E4F5F] leading-tight"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              The people you'll work with directly.
            </h2>
            <p className="mt-4 text-[15px] text-gray-500 max-w-2xl leading-relaxed">
              TruParcel operates with a core leadership team supported by a wider group of logistics specialists, auditors, and analysts. What sets us apart is that every client has a direct line to the people leading their engagement — not just a support team working in the background.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
            {TEAM.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 28 }}
                animate={teamInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                className="rounded-lg border border-gray-100 bg-[#F3F4F5] overflow-hidden flex flex-col"
                itemScope
                itemType="https://schema.org/Person"
              >
                {/* Photo */}
                {/*<div className="w-full aspect-square overflow-hidden bg-gray-100">*/}
                {/*  <img*/}
                {/*    src={member.photo}*/}
                {/*    alt={`${member.name}, ${member.title} at TruParcel`}*/}
                {/*    className={`w-full h-full ${'objectFit' in member && member.objectFit === 'cover' ? 'object-cover object-top' : 'object-contain object-center'}`}*/}
                {/*    itemProp="image"*/}
                {/*  />*/}
                {/*</div>*/}

                {/* Content */}
                <div className="p-7 flex flex-col flex-1">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3
                        className="text-lg font-bold text-[#2E4F5F]"
                        style={{ fontFamily: "'Inter', sans-serif" }}
                        itemProp="name"
                      >
                        {member.name}
                      </h3>
                      <p
                        className="text-xs font-semibold text-[#0F9ED9] mt-1 tracking-wide uppercase"
                        itemProp="jobTitle"
                      >
                        {member.title}
                      </p>
                    </div>
                    {member.linkedin && (
                      <a
                        href={member.linkedin}
                        target="_blank"
                        rel="nofollow noopener noreferrer"
                        className="w-8 h-8 flex items-center justify-center rounded-full border border-gray-200 text-gray-400 hover:text-[#0F9ED9] hover:border-[#0F9ED9]/40 transition-colors cursor-pointer flex-shrink-0 mt-0.5"
                        aria-label={`${member.name} on LinkedIn`}
                      >
                        <i className="ri-linkedin-line text-base" />
                      </a>
                    )}
                  </div>

                  <p
                    className="mt-4 text-sm text-gray-600 leading-[1.8] flex-1"
                    itemProp="description"
                  >
                    {member.bio}
                  </p>

                  {/* Human detail */}
                  {/*<div className="mt-5 pt-5 border-t border-gray-200">*/}
                  {/*  {member.detail ? (*/}
                  {/*    <p className="text-sm text-gray-400 italic leading-relaxed">{member.detail}</p>*/}
                  {/*  ) : (*/}
                  {/*    <p className="text-xs text-gray-300 italic">Personal detail coming soon.</p>*/}
                  {/*  )}*/}
                  {/*</div>*/}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 5: LOCATIONS ── */}
      <section
        className="py-24 overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #1D3540 0%, #2E4F5F 60%, #26434F 100%)' }}
        ref={locationsRef}
      >
        <div className="max-w-5xl mx-auto px-6 lg:px-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={locationsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="mb-12"
          >
            <span className="text-xs font-semibold tracking-widest uppercase text-[#0F9ED9]">
              Where We Are
            </span>
            <h2
              className="mt-4 text-2xl sm:text-3xl lg:text-4xl font-bold text-white leading-tight"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Three offices. One team. Happy to meet in person.
            </h2>
            <p className="mt-4 text-[15px] text-white/50 max-w-2xl leading-relaxed">
              We have locations in California, Minnesota, and Idaho — which means wherever you are in the country, there is likely a TruParcel office within reach. We are happy to meet face to face. Logistics is a relationship business and we treat it that way.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {LOCATIONS.map((loc, i) => (
              <motion.div
                key={loc.city}
                initial={{ opacity: 0, y: 24 }}
                animate={locationsInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                className="rounded-lg border border-white/10 bg-white/5 p-8 flex flex-col gap-4"
                itemScope
                itemType="https://schema.org/LocalBusiness"
              >
                <div className="w-10 h-10 flex items-center justify-center">
                  <i className={`${loc.icon} text-[#0F9ED9] text-2xl`} />
                </div>
                <div>
                  <h3
                    className="text-xl font-bold text-white"
                    style={{ fontFamily: "'Inter', sans-serif" }}
                    itemProp="name"
                  >
                    {loc.city}
                    <span className="ml-2 text-sm font-normal text-white/40">{loc.state}</span>
                  </h3>
                  <p className="mt-2 text-sm text-white/50 leading-relaxed" itemProp="description">
                    {loc.context}
                  </p>
                </div>
                {/*<div*/}
                {/*  className="mt-auto pt-4 border-t border-white/10"*/}
                {/*  itemProp="address"*/}
                {/*  itemScope*/}
                {/*  itemType="https://schema.org/PostalAddress"*/}
                {/*>*/}
                {/*  {loc.address ? (*/}
                {/*    <p className="text-xs text-white/40 leading-relaxed" itemProp="streetAddress">*/}
                {/*      {loc.address}*/}
                {/*    </p>*/}
                {/*  ) : (*/}
                {/*    <div className="flex items-center gap-2 text-xs text-white/25 italic">*/}
                {/*      <i className="ri-map-pin-line text-white/20" />*/}
                {/*      <span>Address coming soon</span>*/}
                {/*    </div>*/}
                {/*  )}*/}
                {/*</div>*/}
              </motion.div>
            ))}
          </div>

          {/* Nationwide note */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={locationsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="mt-8 text-center text-sm text-white/35 leading-relaxed"
          >
            Not near any of our offices? We work with clients nationwide — and we&apos;ll travel when it makes sense.
          </motion.p>
        </div>
      </section>

      {/* ── SECTION 6: CTA ── */}
      <section className="py-24 bg-white" ref={ctaRef}>
        <div className="max-w-3xl mx-auto px-6 lg:px-16 text-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={ctaInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <span className="text-xs font-semibold tracking-widest uppercase text-[#0F9ED9]">
              Work With Us
            </span>
            <h2
              className="mt-4 text-2xl sm:text-3xl lg:text-4xl font-bold text-[#2E4F5F] leading-tight"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Want to talk to the people behind the process?
            </h2>
            <p className="mt-5 text-[15px] text-gray-500 leading-relaxed max-w-xl mx-auto">
              Schedule a 30-minute call directly with our team. We&apos;ll look at your shipping profile and give you a straight answer on what&apos;s possible — no commitment, no obligation.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/contact"
                className="px-8 py-3.5 rounded-md bg-[#0F9ED9] text-white font-semibold text-sm hover:bg-[#0B85B8] transition-colors duration-200 cursor-pointer whitespace-nowrap"
              >
                Schedule a consultation
              </Link>
            </div>

            {/* Reassurance strip */}
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-5 sm:gap-8">
              {[
                { icon: 'ri-user-star-line', text: 'Direct access to the owners' },
                { icon: 'ri-funds-line', text: 'Performance-based fees' },
                { icon: 'ri-shield-check-line', text: 'Everything covered under NDA' },
              ].map((item) => (
                <div key={item.text} className="flex items-center gap-2 text-xs text-gray-400">
                  <div className="w-4 h-4 flex items-center justify-center">
                    <i className={`${item.icon} text-[#0F9ED9]`} style={{ fontSize: 14 }} />
                  </div>
                  <span>{item.text}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
