import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';

const FAQS = [
  {
    id: 'q1',
    question: 'What is a General Rate Increase (GRI)?',
    answer:
      'A General Rate Increase is an annual adjustment to UPS and FedEx\'s published base rates, typically announced in Q4 and effective January of the following year. GRIs apply to all services — air and ground — and affect both list rate shippers and negotiated contract shippers. The net impact on any individual account depends on how discounts are structured within the contract.',
  },
  {
    id: 'q2',
    question: 'Does the GRI apply to negotiated contract rates?',
    answer:
      'Yes — but the impact depends on how discounts are structured. Percentage-off discount contracts mean the dollar amount of the increase compounds as the base rate rises: a 15% discount applied to a higher base rate produces a higher net charge every year. Some contracts include GRI cap provisions that limit how much of the increase passes through to the shipper. Most do not include these provisions unless they were specifically negotiated.',
  },
  {
    id: 'q3',
    question: 'How much have UPS and FedEx rates increased since 2018?',
    answer:
      'The ground residential minimum charge has increased 65% for FedEx — from $11.18 in 2018 to $18.44 in 2026 — and 63% for UPS, from $11.37 to $18.49 over the same period. Annual GRI percentages ranged from 4.9% to 6.9% across those eight years. The compounding effect of sequential annual increases is significantly larger than any single year\'s percentage suggests, and does not account for parallel surcharge increases over the same period.',
  },
  {
    id: 'q4',
    question: 'Why do UPS and FedEx always announce the same GRI?',
    answer:
      'UPS and FedEx have matched each other\'s GRI percentage exactly in every year since 2022. This reflects the duopolistic structure of the U.S. parcel carrier market, where both carriers serve the same commercial shipper base and face limited competitive pressure to differentiate on headline rate increases. Switching carriers will not reduce GRI exposure — both carriers raise at comparable rates. The more productive question is how the contract is structured relative to the increase, and whether the current rate reflects the shipper\'s actual volume leverage.',
  },
  {
    id: 'q5',
    question: 'When does the 2026 GRI take effect?',
    answer:
      'The 2026 GRI took effect in January 2026 for both UPS and FedEx. Exact effective dates can vary by service type and are documented in the downloadable GRI report above. Negotiated contract terms may affect when and how the increase applies to specific accounts — shippers with active contracts should review their agreement terms and confirm with their carrier representative if the effective date is not clearly stated.',
  },
  {
    id: 'q6',
    question: 'What is the best way to respond to a GRI?',
    answer: (
      <>
        Four actions are worth taking in the weeks following a GRI announcement: audit your
        contract structure to understand how the GRI is absorbed; review full surcharge exposure
        beyond the headline rate percentage; audit recent invoices for billing errors that are now
        more expensive at higher rates; and prepare for the next contract negotiation using the GRI
        as leverage for restructuring. See{' '}
        <Link
          to="/services/contract-negotiation"
          className="text-[#0F9ED9] hover:text-[#0B85B8] underline underline-offset-2 transition-colors duration-150"
        >
          contract analysis
        </Link>{' '}
        and{' '}
        <Link
          to="/services/contract-negotiation"
          className="text-[#0F9ED9] hover:text-[#0B85B8] underline underline-offset-2 transition-colors duration-150"
        >
          rate negotiation
        </Link>{' '}
        for more.
      </>
    ),
  },
];

export default function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggle = (id: string) => setOpenId((prev) => (prev === id ? null : id));

  return (
    <section id="faq" className="py-20 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-16">
        <div className="grid grid-cols-12 gap-12">

          {/* Left col — labels */}
          <div className="col-span-4">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest text-[#0F9ED9] uppercase mb-5"
            >
              <span className="w-4 h-4 flex items-center justify-center">
                <i className="ri-question-answer-line text-sm" />
              </span>
              Frequently Asked Questions
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: 0.06 }}
              className="text-3xl font-bold text-gray-900 leading-tight tracking-tight mb-4"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              GRI questions,{' '}
              <span className="text-gray-400 font-light italic">answered directly.</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-sm text-gray-500 leading-relaxed"
            >
              Common questions about how the UPS and FedEx General Rate Increase works and what
              shippers can do about it.
            </motion.p>
          </div>

          {/* Right col — accordion */}
          <div className="col-span-8">
            <div className="flex flex-col divide-y divide-gray-100">
              {FAQS.map((faq, i) => {
                const isOpen = openId === faq.id;
                return (
                  <motion.div
                    key={faq.id}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: i * 0.06 }}
                  >
                    <button
                      onClick={() => toggle(faq.id)}
                      className="w-full flex items-start justify-between gap-4 py-5 text-left cursor-pointer bg-transparent border-0 outline-none group"
                      aria-expanded={isOpen}
                    >
                      <span
                        className={`text-sm font-semibold leading-snug transition-colors duration-150 ${
                          isOpen ? 'text-[#0F9ED9]' : 'text-gray-800 group-hover:text-gray-900'
                        }`}
                        style={{ fontFamily: "'Inter', sans-serif" }}
                      >
                        {faq.question}
                      </span>
                      <span
                        className={`w-5 h-5 flex items-center justify-center shrink-0 mt-0.5 transition-all duration-200 ${
                          isOpen ? 'text-[#0F9ED9] rotate-180' : 'text-gray-400'
                        }`}
                      >
                        <i className="ri-arrow-down-s-line text-base" />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          key="answer"
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.28, ease: 'easeInOut' }}
                          className="overflow-hidden"
                        >
                          <p className="text-sm text-gray-600 leading-relaxed pb-5 max-w-xl">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
