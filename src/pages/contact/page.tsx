import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import NavBar from '../home/components/NavBar';
import Footer from '../home/components/Footer';
import ContactForm from './components/ContactForm';
import { brand } from '@/config/brand';

const CALENDLY_URL = import.meta.env.VITE_CALENDLY_URL || brand.calendlyUrl;

const CONTACT_INFO = [
  { icon: 'ri-phone-line', label: 'Phone', value: '(844) 774-4779', href: 'tel:8447744779' },
  { icon: 'ri-mail-line', label: 'Email', value: brand.email, href: `mailto:${brand.email}` },
  { icon: 'ri-map-pin-line', label: 'Headquarters', value: 'Minneapolis, MN', href: null },
];

export default function ContactPage() {
  const formRef = useRef<HTMLDivElement>(null);
  const inView = useInView(formRef, { once: true, margin: '-60px' });

  return (
    <div className="w-full min-h-screen bg-white">
      <NavBar />

      {/* Page header */}
      <section
        className="pt-28 pb-20 relative overflow-hidden"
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
              Get in Touch
            </span>
            <h1
              className="mt-4 text-4xl sm:text-5xl font-bold text-white leading-tight"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              <span className="block">Your parcel spend is hiding something.</span>
              <span className="block italic text-[#0F9ED9]">Let&apos;s find out what.</span>
            </h1>
            <p className="mt-5 text-base text-white/55 max-w-xl mx-auto leading-relaxed">
              Schedule a consultation or send us your details. We&apos;ll review your situation and get back within one business day.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main content */}
      <section id="request-form" className="py-20 bg-white" ref={formRef}>
        <div className="max-w-5xl mx-auto px-6 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">

            {/* Left column */}
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7 }}
              className="lg:col-span-2 flex flex-col gap-8"
            >
              {/* Book a call card */}
              <div className="rounded-lg bg-[#2E4F5F] p-8">
                <div className="w-10 h-10 flex items-center justify-center">
                  <i className="ri-calendar-check-line text-[#0F9ED9] text-2xl" />
                </div>
                <h3
                  className="mt-4 text-lg font-bold text-white"
                  style={{ fontFamily: "'Inter', sans-serif" }}
                >
                  Book a strategy call
                </h3>
                <p className="mt-3 text-sm text-white/55 leading-relaxed">
                  Schedule a 30-minute call directly with our team — including the owners. We&apos;ll take an honest look at your shipping profile and give you a straight answer on where savings are likely to exist.
                </p>
                <ul className="mt-5 flex flex-col gap-3">
                  {[
                    'Review of your current carrier contracts',
                    'Preliminary savings estimate',
                    'Direct Q&A with the TruParcel team',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-white/70">
                      <span className="w-4 h-4 flex items-center justify-center flex-shrink-0 mt-0.5">
                        <i className="ri-check-line text-[#0F9ED9] text-sm" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
                <a
                  href={CALENDLY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    window.dataLayer = window.dataLayer || [];
                    window.dataLayer.push({ event: 'schedule_consultation_clicked' });
                  }}
                  className="mt-7 inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#0F9ED9] text-white text-sm font-semibold hover:bg-[#0B85B8] transition-colors duration-200 cursor-pointer whitespace-nowrap"
                >
                  <span className="w-4 h-4 flex items-center justify-center">
                    <i className="ri-calendar-2-line text-sm" />
                  </span>
                  Schedule a consultation
                </a>
              </div>

              {/* Contact info */}
              <div className="flex flex-col gap-4">
                <p className="text-sm font-semibold text-[#2E4F5F]">Contact or speak to someone immediately:</p>
                {CONTACT_INFO.map((info) => (
                  <div key={info.label} className="flex items-center gap-4">
                    <div className="w-9 h-9 flex items-center justify-center rounded-md bg-[#F3F4F5] border border-gray-100">
                      <i className={`${info.icon} text-[#0F9ED9] text-base`} />
                    </div>
                    <div>
                      <div className="text-xs text-gray-400 font-semibold tracking-widest uppercase">{info.label}</div>
                      {info.href ? (
                        <a href={info.href} className="text-sm text-[#2E4F5F] font-medium hover:text-[#0F9ED9] transition-colors">
                          {info.value}
                        </a>
                      ) : (
                        <div className="text-sm text-[#2E4F5F] font-medium">{info.value}</div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right column — form */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="lg:col-span-3"
            >
              <ContactForm formId="truparcel-contact-page" />
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
