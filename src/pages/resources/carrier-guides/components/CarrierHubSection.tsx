import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const MotionLink = motion(Link);

type TopicTag =
  | 'Surcharge structures'
  | 'Billing errors'
  | 'Refund & claims'
  | 'Contracts'
  | 'Strengths & weaknesses';

interface CarrierCard {
  title: string;
  description: string;
  tags: TopicTag[];
  url: string;
  icon: string;
}

const CARRIERS: CarrierCard[] = [
  {
    title: 'FedEx',
    description:
      'The dominant carrier for time-definite express services and international shipping — and one of the most complex surcharge structures in the industry.',
    tags: ['Surcharge structures', 'Billing errors', 'Contracts'],
    url: '/resources/carrier-guides/fedex',
    icon: 'ri-flight-takeoff-line',
  },
  {
    title: 'UPS',
    description:
      'The largest parcel carrier by volume in the U.S. — with one of the most extensive ground networks and a contract structure worth understanding in depth.',
    tags: ['Surcharge structures', 'Contracts', 'Strengths & weaknesses'],
    url: '/resources/carrier-guides/ups',
    icon: 'ri-map-2-line',
  },
  {
    title: 'USPS',
    description:
      'Often overlooked by high-volume shippers — but uniquely cost-effective for lightweight residential deliveries where private carriers add significant surcharges.',
    tags: ['Surcharge structures', 'Strengths & weaknesses', 'Billing errors'],
    url: '/resources/carrier-guides/usps',
    icon: 'ri-government-line',
  },
  {
    title: 'DHL',
    description:
      'The leading carrier for international express shipping — with a contract structure and surcharge framework that differs significantly from domestic carriers.',
    tags: ['Contracts', 'Surcharge structures', 'Strengths & weaknesses'],
    url: '/resources/carrier-guides/dhl',
    icon: 'ri-earth-line',
  },
  {
    title: 'Regional carriers',
    description:
      'OnTrac, LSO, Spee-Dee, LaserShip, and others — regional carriers offer competitive alternatives to UPS and FedEx for high-density lanes in specific geographies.',
    tags: ['Strengths & weaknesses', 'Surcharge structures', 'Contracts'],
    url: '/resources/carrier-guides/regional-carriers',
    icon: 'ri-map-pin-2-line',
  },
  {
    title: 'Freight',
    description:
      'LTL and FTL freight operates under different rules from parcel carriers — understanding the difference matters for companies shipping across both categories.',
    tags: ['Contracts', 'Surcharge structures', 'Billing errors'],
    url: '/resources/carrier-guides/freight',
    icon: 'ri-truck-2-line',
  },
];

interface CarrierCardComponentProps {
  card: CarrierCard;
  index: number;
}

function CarrierCardComponent({ card, index }: CarrierCardComponentProps) {
  return (
    <MotionLink
      to={card.url}
      initial={{ opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.07 }}
      className="group bg-white border border-gray-100 rounded-lg p-6 cursor-pointer hover:border-gray-300 transition-all duration-200 flex flex-col gap-5"
    >
      {/* Card top row: icon badge + carrier name */}
      <div className="flex items-start gap-4">
        <div className="w-10 h-10 flex items-center justify-center rounded-md bg-gray-50 border border-gray-100 shrink-0">
          <i className={`${card.icon} text-gray-500 text-base`} />
        </div>
        <div className="flex-1 min-w-0">
          <h3
            className="text-base font-semibold text-gray-900 group-hover:text-[#0F9ED9] transition-colors duration-200"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            {card.title}
          </h3>
        </div>
      </div>

      {/* Description */}
      <p className="text-sm text-gray-500 leading-relaxed flex-1">
        {card.description}
      </p>

      {/* Topic tags — read-only labels showing what the guide covers */}
      <div className="flex flex-wrap gap-1.5">
        {card.tags.map((tag) => (
          <span
            key={tag}
            className="px-2.5 py-1 rounded-full text-xs font-medium border bg-gray-50 border-gray-150 text-gray-400"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Read the guide link */}
      <div className="pt-1 border-t border-gray-50">
        <span className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-400 group-hover:text-[#0F9ED9] transition-colors duration-200">
          Read the guide
          <span className="w-4 h-4 flex items-center justify-center">
            <i className="ri-arrow-right-line text-sm" />
          </span>
        </span>
      </div>
    </MotionLink>
  );
}

export default function CarrierHubSection() {
  return (
    <section className="py-14 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">
        {/* Intro line */}
        <p className="text-sm text-gray-400 font-medium tracking-wide mb-8">
          Six carriers. Five topics each. Everything a business shipper needs to know.
        </p>

        {/* 3×2 grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {CARRIERS.map((card, i) => (
            <CarrierCardComponent
              key={card.title}
              card={card}
              index={i}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
