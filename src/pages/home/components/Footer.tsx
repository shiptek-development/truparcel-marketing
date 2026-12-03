import { Link } from 'react-router-dom';
import { brand } from '@/config/brand';

const FOOTER_NAV = [
  {
    heading: 'Services',
    links: [
      { label: 'Refund Auditing', href: '/services/refund-auditing' },
      { label: 'Contract Analysis', href: '/services/contract-analysis' },
      { label: 'Shipping Strategy', href: '/services/shipping-strategy' },
      { label: 'Rate Negotiation', href: '/services/rate-negotiation' },
    ],
  },
  {
    heading: 'Resources',
    links: [
      // { label: 'Carrier Guides', href: '/resources/carrier-guides' },
      { label: 'Case Studies', href: '/resources/case-studies' },
      { label: 'GRI Report', href: '/resources/gri-report' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Careers', href: '/careers' },
      { label: 'Contact', href: '/contact' },
    ],
  },
];

export default function Footer() {
  const SOCIAL_LINKS = [
    { icon: 'ri-linkedin-box-line', href: brand.socialMedia.linkedin, label: 'LinkedIn' },
    { icon: 'ri-twitter-x-line', href: brand.socialMedia.twitterX, label: 'X (Twitter)' },
    { icon: 'ri-instagram-line', href: brand.socialMedia.instagram, label: 'Instagram' },
    { icon: 'ri-facebook-fill', href: brand.socialMedia.facebook, label: 'Facebook' },
  ].filter((link) => link.href);

  return (
    <footer className="bg-[#1D3540] border-t border-white/5 w-full">
      <div className="max-w-7xl mx-auto px-6 lg:px-16 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 pb-12 border-b border-white/8">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="inline-block cursor-pointer">
              <img
                src={brand.logoPathLight}
                alt={`${brand.name} Logo`}
                className="h-9 w-auto object-contain"
              />
            </Link>
            <p className="mt-5 text-sm text-white/40 leading-relaxed max-w-xs">
              {brand.name} is a parcel optimization partner — helping businesses recover refunds,
              analyze contracts, and negotiate better rates. Performance-based. No upfront cost.
            </p>
            <div className="mt-6 flex gap-3">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-9 h-9 flex items-center justify-center rounded-md border border-white/10 text-white/40 hover:text-white/70 hover:border-white/25 transition-colors duration-200 cursor-pointer"
                >
                  <i className={`${social.icon} text-sm`} />
                </a>
              ))}
            </div>
          </div>

          {/* Nav links */}
          <div className="lg:col-span-2 grid grid-cols-3 gap-8">
            {FOOTER_NAV.map((group) => (
              <div key={group.heading}>
                <h4 className="text-xs font-semibold text-white/30 tracking-widest uppercase mb-5">
                  {group.heading}
                </h4>
                <ul className="flex flex-col gap-3">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        to={link.href}
                        className="text-sm text-white/50 hover:text-white/80 transition-colors duration-200"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="lg:col-span-1 lg:col-start-5">
            <h4 className="text-xs font-semibold text-white/30 tracking-widest uppercase mb-5">
              Start Saving Today
            </h4>
            <p className="text-sm text-white/40 leading-relaxed mb-5">
              Businesses shipping at scale consistently overpay by 20–30% on annual parcel spend.
              Let us show you exactly how much you could recover — free, with no commitment.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#0F9ED9] text-white text-sm font-semibold hover:bg-[#0B85B8] transition-colors duration-200 cursor-pointer whitespace-nowrap"
            >
              <span className="w-4 h-4 flex items-center justify-center">
                <i className="ri-arrow-right-up-line text-sm" />
              </span>
              See My Savings
            </Link>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/25">
            &copy; {new Date().getFullYear()} {brand.name}. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link to="/privacy" className="text-xs text-white/25 hover:text-white/50 transition-colors cursor-pointer">
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
