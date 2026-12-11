import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import ContactForm from '../../contact/components/ContactForm';
import { brand } from '@/config/brand';

const CALENDLY_URL = import.meta.env.VITE_CALENDLY_URL || brand.calendlyUrl;

const CONTACT_INFO = [
  { icon: 'ri-phone-line', label: 'PHONE', value: '(844) 774-4779' },
  { icon: 'ri-mail-line', label: 'EMAIL', value: brand.email },
  { icon: 'ri-map-pin-line', label: 'HEADQUARTERS', value: 'Minneapolis, MN' },
];

export default function ContactSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="contact" className="py-28 bg-white w-full">
      <div className="max-w-7xl mx-auto px-6 lg:px-16" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center max-w-4xl mx-auto mb-16"
        >
          <span className="text-xs font-semibold tracking-widest uppercase text-[#0F9ED9]">
            Get Started
          </span>
          <h2
            className="mt-3 text-4xl lg:text-5xl font-bold text-[#2E4F5F] leading-tight text-center"
            style={{ fontFamily: "'Inter', sans-serif" }}
          >
            <span className="block">Your parcel spend is hiding something.</span>
            <span className="block italic text-[#0F9ED9]">Let&apos;s find out what.</span>
          </h2>
          <p className="mt-6 text-lg font-semibold text-[#2E4F5F] leading-snug" style={{ fontFamily: "'Inter', sans-serif" }}>
            The question is not if savings exist.{' '}
            <span className="italic text-[#0F9ED9]">The question is how much.</span>
          </p>
          <p className="mt-4 text-base text-gray-500 leading-relaxed">
            Schedule a consultation or send us your details. We&apos;ll review your situation and get back to you within one business day.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
          {/* Left side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-2 flex flex-col justify-between"
          >
            {/* Appointment CTA box */}
            <div className="rounded-lg bg-[#2E4F5F] p-8">
              <div className="w-10 h-10 flex items-center justify-center">
                <i className="ri-calendar-check-line text-[#0F9ED9] text-2xl" />
              </div>
              <h3
                className="mt-4 text-xl font-bold text-white"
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
            <div className="mt-8 flex flex-col gap-4">
              <p className="text-sm font-semibold text-[#2E4F5F] mb-1">Prefer to reach out directly?</p>
              {CONTACT_INFO.map((info) => (
                <div key={info.label} className="flex items-center gap-4">
                  <div className="w-9 h-9 flex items-center justify-center rounded-md bg-[#F3F4F5] border border-gray-100">
                    <i className={`${info.icon} text-[#0F9ED9] text-base`} />
                  </div>
                  <div>
                    <div className="text-xs text-gray-400 font-semibold tracking-widest uppercase">{info.label}</div>
                    <div className="text-sm text-[#2E4F5F] font-medium hover:text-[#0F9ED9] transition-colors">{info.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right side — form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-3"
          >
            <ContactForm formId="truparcel-contact-home" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
