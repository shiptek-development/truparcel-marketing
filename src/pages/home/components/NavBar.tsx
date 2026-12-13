import type { RefObject, MouseEvent as ReactMouseEvent } from 'react';
import { useState, useEffect, useRef } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { brand } from '@/config/brand';

type SubItem = {
  label: string;
  href: string;
  icon?: string;
  isAnchor?: boolean;
};

type NavDropdown = {
  kind: 'dropdown';
  label: string;
  items: SubItem[];
};

type NavLink = {
  kind: 'link';
  label: string;
  href: string;
  /** Homepage section (e.g. `#process`) — scrolls there, navigating home first if needed. */
  isAnchor?: boolean;
};

type NavItem = NavDropdown | NavLink;

// Flat nav per the TruParcel brand guide: Home (logo), Contract Negotiation,
// Invoice Auditing, How It Works, Results, About, Contact + one primary CTA.
const NAV_ITEMS: NavItem[] = [
  { kind: 'link', label: 'Contract Negotiation', href: '/services/contract-negotiation' },
  { kind: 'link', label: 'Invoice Auditing', href: '/services/invoice-auditing' },
  { kind: 'link', label: 'How It Works', href: '#process', isAnchor: true },
  { kind: 'link', label: 'Results', href: '/resources/case-studies' },
  { kind: 'link', label: 'About', href: '/about' },
  { kind: 'link', label: 'Contact', href: '/contact' },
];

function DesktopDropdown({ items, isAnchorGroup, onAnchorClick }: {
  items: SubItem[];
  isAnchorGroup?: boolean;
  onAnchorClick: (href: string) => void;
}) {
  return (
    <div
      className="absolute top-full left-1/2 -translate-x-1/2 mt-3 bg-white rounded-xl border border-gray-100 overflow-hidden z-50"
      style={{ boxShadow: '0 8px 32px rgba(0,0,0,0.10)', minWidth: '12rem' }}
    >
      {isAnchorGroup && (
        <div className="px-4 pt-3 pb-1">
          <span className="text-[10px] font-semibold tracking-widest uppercase text-gray-400">
            Homepage sections
          </span>
        </div>
      )}
      {items.map((item) => {
        if (item.isAnchor) {
          return (
            <button
              key={item.label}
              onClick={() => onAnchorClick(item.href)}
              className="flex items-center gap-3 w-full text-left px-4 py-2.5 text-sm text-gray-500 hover:bg-gray-50 hover:text-gray-700 transition-colors duration-150 cursor-pointer whitespace-nowrap"
            >
              {item.icon && (
                <span className="w-5 h-5 flex items-center justify-center text-gray-400">
                  <i className={item.icon} style={{ fontSize: 14 }} />
                </span>
              )}
              {item.label}
              <span className="ml-auto w-4 h-4 flex items-center justify-center">
                <i className="ri-anchor-line text-gray-300" style={{ fontSize: 11 }} />
              </span>
            </button>
          );
        }
        return (
          <Link
            key={item.label}
            to={item.href}
            className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-colors duration-150 cursor-pointer whitespace-nowrap"
          >
            {item.icon && (
              <span className="w-5 h-5 flex items-center justify-center text-[#0F9ED9]">
                <i className={item.icon} style={{ fontSize: 14 }} />
              </span>
            )}
            {item.label}
          </Link>
        );
      })}
    </div>
  );
}

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const navigate = useNavigate();
  const location = useLocation();
  const isHome = location.pathname === '/';

  const isScrolledStyle = !isHome || scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setOpenDropdown(null);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleAnchorClick = (href: string) => {
    setMenuOpen(false);
    setOpenDropdown(null);
    if (isHome) {
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else {
      navigate('/', { state: { scrollTo: href } });
    }
  };

  // The primary CTA normally navigates to /contact. If the visitor is already
  // on /contact, that's a same-route Link click that React Router treats as a
  // no-op (no scroll, no re-render) — Clarity was flagging this as a dead
  // click. Scroll to the form instead so the click always does something.
  const isContactPage = location.pathname === '/contact';
  const handleFreeAnalysisClick = (e: ReactMouseEvent<HTMLAnchorElement>) => {
    setMenuOpen(false);
    if (isContactPage) {
      e.preventDefault();
      const target = document.querySelector('#request-form');
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  const textBase = isScrolledStyle ? 'text-gray-600 hover:text-gray-900' : 'text-white/80 hover:text-white';
  const chevronColor = isScrolledStyle ? 'text-gray-400' : 'text-white/60';

  return (
    <header
      ref={navRef as RefObject<HTMLElement>}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolledStyle ? 'bg-white border-b border-gray-100' : 'bg-transparent'
      }`}
      style={{ height: 72 }}
    >
      <nav className="flex items-center justify-between h-full px-6 lg:px-16">
        {/* Logo */}
        <Link to="/" className="flex items-center cursor-pointer flex-shrink-0">
          <img
            src={
              isScrolledStyle
                ? brand.logoPathDark
                : brand.logoPathLight
            }
            alt={`${brand.name} Logo`}
            className="h-10 w-auto object-contain"
          />
        </Link>

        {/* Desktop nav */}
        <div className="hidden lg:flex items-center gap-5 xl:gap-7">
          {NAV_ITEMS.map((item) => {
            if (item.kind === 'dropdown') {
              const isOpen = openDropdown === item.label;
              const isAnchorGroup = item.items.every((i) => i.isAnchor);
              return (
                <div key={item.label} className="relative">
                  <button
                    onClick={() => setOpenDropdown(isOpen ? null : item.label)}
                    className={`flex items-center gap-1 text-sm font-medium tracking-wide cursor-pointer transition-colors duration-200 whitespace-nowrap bg-transparent border-0 outline-none ${textBase}`}
                  >
                    {item.label}
                    <span className={`w-4 h-4 flex items-center justify-center transition-transform duration-200 ${isOpen ? 'rotate-180' : ''} ${chevronColor}`}>
                      <i className="ri-arrow-down-s-line" style={{ fontSize: 16 }} />
                    </span>
                  </button>
                  {isOpen && (
                    <DesktopDropdown
                      items={item.items}
                      isAnchorGroup={isAnchorGroup}
                      onAnchorClick={handleAnchorClick}
                    />
                  )}
                </div>
              );
            }
            if (item.isAnchor) {
              return (
                <a
                  key={item.label}
                  href={`/${item.href}`}
                  onClick={(e) => { e.preventDefault(); handleAnchorClick(item.href); }}
                  className={`text-sm font-medium tracking-wide cursor-pointer transition-colors duration-200 whitespace-nowrap ${textBase}`}
                >
                  {item.label}
                </a>
              );
            }
            return (
              <Link
                key={item.label}
                to={item.href}
                className={`text-sm font-medium tracking-wide cursor-pointer transition-colors duration-200 whitespace-nowrap ${textBase}`}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            to="/contact"
            onClick={handleFreeAnalysisClick}
            className="ml-1 px-5 py-2 text-sm font-semibold rounded-md bg-[#0F9ED9] text-white hover:bg-[#0B85B8] transition-colors duration-200 cursor-pointer whitespace-nowrap"
          >
            Get Your Shipping Savings Review
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          className={`lg:hidden flex flex-col gap-1.5 cursor-pointer p-1 ${isScrolledStyle ? 'text-gray-800' : 'text-white'}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span className={`block w-6 h-0.5 transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''} ${isScrolledStyle ? 'bg-gray-800' : 'bg-white'}`} />
          <span className={`block w-6 h-0.5 transition-all duration-300 ${menuOpen ? 'opacity-0' : ''} ${isScrolledStyle ? 'bg-gray-800' : 'bg-white'}`} />
          <span className={`block w-6 h-0.5 transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''} ${isScrolledStyle ? 'bg-gray-800' : 'bg-white'}`} />
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`lg:hidden bg-white border-b border-gray-100 overflow-y-auto transition-all duration-300 ${
          menuOpen ? 'max-h-screen' : 'max-h-0'
        }`}
      >
        <div className="flex flex-col px-6 pt-3 pb-6 gap-0.5">
          {NAV_ITEMS.map((item) => {
            if (item.kind === 'dropdown') {
              const isExpanded = mobileExpanded === item.label;
              const isAnchorGroup = item.items.every((i) => i.isAnchor);
              return (
                <div key={item.label} className="border-b border-gray-50 last:border-0">
                  <button
                    onClick={() => setMobileExpanded(isExpanded ? null : item.label)}
                    className="flex items-center justify-between w-full py-3 text-sm font-semibold text-gray-800 hover:text-gray-900 cursor-pointer bg-transparent border-0 outline-none whitespace-nowrap"
                  >
                    {item.label}
                    <span className={`w-5 h-5 flex items-center justify-center transition-transform duration-200 text-gray-400 ${isExpanded ? 'rotate-180' : ''}`}>
                      <i className="ri-arrow-down-s-line" style={{ fontSize: 18 }} />
                    </span>
                  </button>
                  {isExpanded && (
                    <div className="pb-2 flex flex-col gap-0">
                      {isAnchorGroup && (
                        <span className="pl-4 pt-1 pb-2 text-[10px] font-semibold tracking-widest uppercase text-gray-400">
                          Homepage sections
                        </span>
                      )}
                      {item.items.map((sub) => {
                        if (sub.isAnchor) {
                          return (
                            <button
                              key={sub.label}
                              onClick={() => handleAnchorClick(sub.href)}
                              className="flex items-center gap-2.5 pl-4 pr-3 py-2.5 text-sm text-gray-400 hover:text-gray-600 cursor-pointer whitespace-nowrap w-full text-left bg-transparent border-0 outline-none"
                            >
                              {sub.icon && (
                                <span className="w-4 h-4 flex items-center justify-center text-gray-300">
                                  <i className={sub.icon} style={{ fontSize: 13 }} />
                                </span>
                              )}
                              <span className="italic">{sub.label}</span>
                              <span className="ml-auto w-4 h-4 flex items-center justify-center">
                                <i className="ri-anchor-line text-gray-300" style={{ fontSize: 11 }} />
                              </span>
                            </button>
                          );
                        }
                        return (
                          <Link
                            key={sub.label}
                            to={sub.href}
                            className="flex items-center gap-2.5 pl-4 pr-3 py-2.5 text-sm text-gray-600 hover:text-gray-900 cursor-pointer whitespace-nowrap"
                            onClick={() => setMenuOpen(false)}
                          >
                            {sub.icon && (
                              <span className="w-4 h-4 flex items-center justify-center text-[#0F9ED9]">
                                <i className={sub.icon} style={{ fontSize: 13 }} />
                              </span>
                            )}
                            {sub.label}
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            }
            if (item.isAnchor) {
              return (
                <a
                  key={item.label}
                  href={`/${item.href}`}
                  onClick={(e) => { e.preventDefault(); handleAnchorClick(item.href); }}
                  className="py-3 text-sm font-semibold text-gray-800 hover:text-gray-900 cursor-pointer whitespace-nowrap border-b border-gray-50 last:border-0"
                >
                  {item.label}
                </a>
              );
            }
            return (
              <Link
                key={item.label}
                to={item.href}
                className="py-3 text-sm font-semibold text-gray-800 hover:text-gray-900 cursor-pointer whitespace-nowrap border-b border-gray-50 last:border-0"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            );
          })}

          {/* Full-width CTA */}
          <div className="pt-4">
            <Link
              to="/contact"
              onClick={handleFreeAnalysisClick}
              className="block w-full text-center py-3.5 text-sm font-semibold rounded-md bg-[#0F9ED9] text-white hover:bg-[#0B85B8] transition-colors duration-200 cursor-pointer whitespace-nowrap"
            >
              Get Your Shipping Savings Review
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
