import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import NavBar from './home/components/NavBar';
import Footer from './home/components/Footer';

export default function NotFound() {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const pathname = location.pathname;
    // Normalize: strip leading/trailing slashes, remove .html, and lowercase
    const normalizedPath = pathname.replace(/^\/|\/$/g, '').replace(/\.html$/i, '').toLowerCase();


    const notify404 = async () => {
      const ua = navigator.userAgent;
      const lowerUA = ua.toLowerCase();

      // Basic bot filtering on client side to avoid unnecessary requests
      const isBot =
        lowerUA.includes('spider-feedback') ||
        ua.includes('Chrome/133.0.0.0') ||
        /bot|spider|crawl|slurp|headless|lighthouse|ia_archiver/i.test(ua);

      if (isBot) return;

      try {
        await fetch('/api/notify-404', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            requestedUrl: window.location.href,
            referrer: document.referrer,
            userAgent: navigator.userAgent,
          }),
        });
      } catch (err) {
        // Silently fail to not disrupt user experience
      }
    };

    notify404();
  }, [location, navigate]);

  return (
    <div className="w-full min-h-screen bg-[#F3F4F5] flex flex-col">
      {/* SEO tags */}
      <title>404 — Page Not Found | TruParcel</title>
      <meta name="description" content="The page you are looking for doesn't exist. Return to the TruParcel homepage to explore our parcel optimization services." />
      <meta name="robots" content="noindex, follow" />

      <NavBar />

      <main className="flex-grow flex flex-col items-center justify-center px-6 py-24 md:py-32">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl w-full flex flex-col items-center text-center"
        >
          {/* Tracking ID Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#EAF6FC] border border-[#D6EEF9] rounded-full mb-8">
            <i className="ri-error-warning-line text-[#0F9ED9] text-sm"></i>
            <span className="text-[#0F9ED9] text-xs font-bold tracking-wide uppercase">
              Tracking ID: ERR-404
            </span>
          </div>

          {/* Large 404 and Icon */}
          <div className="relative mb-8">
            <h1 className="text-[120px] md:text-[224px] font-black text-[#0F9ED9] opacity-10 leading-none select-none">
              404
            </h1>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div className="w-16 h-16 md:w-20 md:h-20 bg-white border border-[#f3f4f6] rounded-2xl shadow-lg flex items-center justify-center mb-4">
                <i className="ri-box-3-line text-[#0F9ED9] text-3xl md:text-4xl"></i>
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-[#111827]">
                Package Not Found
              </h2>
            </div>
          </div>

          {/* Shipment Progress Steps */}
          <div className="w-full max-w-lg mb-12 px-4">
            <div className="flex items-center justify-between relative">
              {/* Progress Line */}
              <div className="absolute top-3.5 left-0 w-full h-0.5 bg-[#f3f4f6] z-0">
                <div className="absolute top-0 left-0 w-3/4 h-full bg-[#0F9ED9]"></div>
              </div>

              {/* Step 1 */}
              <div className="relative z-10 flex flex-col items-center gap-2">
                <div className="w-7 h-7 bg-[#0F9ED9] rounded-full flex items-center justify-center">
                  <i className="ri-check-line text-white text-[10px]"></i>
                </div>
                <span className="text-[10px] font-medium text-[#0F9ED9] whitespace-nowrap">Order Placed</span>
              </div>

              {/* Step 2 */}
              <div className="relative z-10 flex flex-col items-center gap-2">
                <div className="w-7 h-7 bg-[#0F9ED9] rounded-full flex items-center justify-center">
                  <i className="ri-check-line text-white text-[10px]"></i>
                </div>
                <span className="text-[10px] font-medium text-[#0F9ED9] whitespace-nowrap">Picked Up</span>
              </div>

              {/* Step 3 */}
              <div className="relative z-10 flex flex-col items-center gap-2">
                <div className="w-7 h-7 bg-[#0F9ED9] rounded-full flex items-center justify-center">
                  <i className="ri-check-line text-white text-[10px]"></i>
                </div>
                <span className="text-[10px] font-medium text-[#0F9ED9] whitespace-nowrap">In Transit</span>
              </div>

              {/* Step 4 (Error) */}
              <div className="relative z-10 flex flex-col items-center gap-2">
                <div className="w-7 h-7 bg-[#fee2e2] border-2 border-[#fecaca] rounded-full flex items-center justify-center">
                  <i className="ri-close-line text-[#f87171] text-xs"></i>
                </div>
                <span className="text-[10px] font-medium text-[#f87171] whitespace-nowrap">Page Found</span>
              </div>

              {/* Step 5 (Inactive) */}
              <div className="relative z-10 flex flex-col items-center gap-2">
                <div className="w-7 h-7 bg-[#f3f4f6] rounded-full flex items-center justify-center">
                  <span className="text-[#d1d5db] text-xs font-bold">5</span>
                </div>
                <span className="text-[10px] font-medium text-[#d1d5db] whitespace-nowrap">Delivered</span>
              </div>
            </div>
          </div>

          {/* Description */}
          <p className="text-[#6b7280] text-sm md:text-base max-w-md mx-auto mb-10 leading-relaxed">
            Looks like this shipment got lost in transit. The page you're looking for
            doesn't exist — but your savings opportunity definitely does.
          </p>

          {/* Delivery Status Card */}
          <div className="w-full max-w-sm bg-white border border-[#f3f4f6] rounded-xl shadow-sm overflow-hidden mb-12">
            <div className="flex items-center justify-between px-5 py-3 border-b border-[#f9fafb]">
              <span className="text-[10px] font-semibold text-[#9ca3af] uppercase tracking-wider">
                Delivery Status
              </span>
              <div className="flex items-center gap-1.5 px-2.5 py-1 bg-[#fef2f2] rounded-full">
                <div className="w-1.5 h-1.5 bg-[#f87171] rounded-full animate-pulse"></div>
                <span className="text-[#ef4444] text-[10px] font-semibold">Exception</span>
              </div>
            </div>
            <div className="p-5 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-[#9ca3af]">
                  <i className="ri-truck-line text-sm"></i>
                  <span className="text-xs">Carrier</span>
                </div>
                <span className="text-xs font-medium text-[#4b5563]">TruParcel Internal</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-[#9ca3af]">
                  <i className="ri-radar-line text-sm"></i>
                  <span className="text-xs">Last Scan</span>
                </div>
                <span className="text-xs font-medium text-[#4b5563]">Route not configured</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-[#9ca3af]">
                  <i className="ri-calendar-event-line text-sm"></i>
                  <span className="text-xs">Est. Delivery</span>
                </div>
                <span className="text-xs font-medium text-[#4b5563]">Try a valid page below</span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-3 mb-20">
            <Link
              to="/"
              className="w-full sm:w-auto px-8 py-3 bg-[#0F9ED9] text-white rounded-md font-semibold text-sm hover:bg-[#0B85B8] transition-colors flex items-center justify-center gap-2"
            >
              <i className="ri-home-4-line"></i>
              Back to Home
            </Link>
            <Link
              to="/contact"
              className="w-full sm:w-auto px-8 py-3 bg-white border border-[#e5e7eb] text-[#374151] rounded-md font-semibold text-sm hover:bg-gray-50 transition-colors flex items-center justify-center gap-2"
            >
              <i className="ri-customer-service-2-line"></i>
              Contact Support
            </Link>
          </div>

          {/* Popular Destinations */}
          <div className="w-full">
            <h3 className="text-[10px] font-semibold text-[#d1d5db] uppercase tracking-[2px] mb-8">
              Popular Destinations
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {[
                { label: 'Refund Auditing', to: '/services/invoice-auditing', icon: 'ri-refund-2-line' },
                { label: 'Contract Analysis', to: '/services/contract-negotiation', icon: 'ri-file-list-3-line' },
                { label: 'Shipping Strategy', to: '/services/contract-negotiation', icon: 'ri-route-line' },
                { label: 'Rate Negotiation', to: '/services/contract-negotiation', icon: 'ri-price-tag-3-line' },
                { label: 'Case Studies', to: '/resources/case-studies', icon: 'ri-file-chart-line' },
              ].map((link) => (
                <Link
                  key={link.label}
                  to={link.to}
                  className="flex items-center gap-3 p-4 bg-white border border-[#f3f4f6] rounded-lg hover:border-[#0F9ED9]/30 hover:shadow-md transition-all group"
                >
                  <div className="w-8 h-8 bg-[#EAF6FC] rounded-md flex items-center justify-center group-hover:bg-[#0F9ED9] transition-colors">
                    <i className={`${link.icon} text-[#0F9ED9] group-hover:text-white`}></i>
                  </div>
                  <span className="text-xs font-medium text-[#4b5563] group-hover:text-[#111827]">
                    {link.label}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}
