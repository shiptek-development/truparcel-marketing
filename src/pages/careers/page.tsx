import React from 'react';
import { motion } from 'framer-motion';
import NavBar from '../home/components/NavBar';
import Footer from '../home/components/Footer';
import { brand } from '@/config/brand';
import CareersForm from './components/CareersForm';

const CULTURE_PILLARS = [
  {
    number: '01',
    title: 'Impact-Driven Work',
    copy: 'Help enterprise brands uncover actionable insights and save millions on logistics operations.',
    icon: 'ri-rocket-2-line'
  },
  {
    number: '02',
    title: 'Continuous Growth',
    copy: 'Work alongside industry experts in a fast-paced environment with dedicated professional development support.',
    icon: 'ri-line-chart-line'
  },
  {
    number: '03',
    title: 'Modern & Flexible',
    copy: 'Enjoy a collaborative, tech-forward work environment designed for autonomy, focus, and results.',
    icon: 'ri-remote-control-line'
  }
];

const FUNCTIONAL_TEAMS = [
  {
    title: 'Data Analytics & Logistics Engineering',
    focus: 'Data pipelines, parcel auditing algorithms, carrier rate structure modeling, and automated report generation.',
    skills: ['SQL', 'Python', 'ETL architecture', 'logistics intelligence'],
    icon: 'ri-database-2-line'
  },
  {
    title: 'Client Success & Account Management',
    focus: 'Onboarding enterprise clients, delivering customized savings reports, and maintaining ongoing client trust.',
    skills: ['Account management', 'parcel carrier negotiation', 'client consultation'],
    icon: 'ri-user-heart-line'
  },
  {
    title: 'Enterprise Sales & Growth',
    focus: 'Introducing TruParcel solutions to shippers, managing sales pipelines, and executing partnership strategies.',
    skills: ['B2B SaaS sales', 'logistics consulting', 'business development'],
    icon: 'ri-global-line'
  }
];

const CareersPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-white font-sans text-[#1D3540] selection:bg-[#0F9ED9]/10 selection:text-[#0F9ED9]">
      <NavBar />

      <main className="pt-32 pb-24">
        {/* Section 1: Hero Banner */}
        <section className="px-6 lg:px-16 max-w-7xl mx-auto mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl"
          >
            <span className="inline-block px-3 py-1 text-[10px] font-bold tracking-[0.2em] uppercase bg-[#0F9ED9]/10 text-[#0F9ED9] rounded-full mb-6">
              Careers at {brand.name}
            </span>
            <h1
              className="text-4xl md:text-5xl lg:text-7xl font-bold tracking-tight leading-[1.1] mb-8"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Building the Future of <span className="text-[#0F9ED9]">Parcel & Logistics</span> Optimization
            </h1>
            <div className="space-y-6 max-w-3xl">
              <p className="text-xl md:text-2xl font-semibold text-gray-700 leading-tight">
                At {brand.name}, we combine advanced data analytics with deep logistics expertise to help businesses streamline shipping, audit parcel costs, and maximize efficiency.
              </p>
              <p className="text-lg text-gray-500 leading-relaxed">
                While we may not always have a specific role posted, our team is constantly growing. We are always eager to connect with bright, data-driven minds across software engineering, parcel analytics, customer success, and enterprise sales.
              </p>
            </div>
          </motion.div>
        </section>

        {/* Section 2: Why Work With Us (Culture Pillars) */}
        <section className="bg-gray-50 py-24 mb-24">
          <div className="px-6 lg:px-16 max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
              <div className="max-w-2xl">
                <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: "'Inter', sans-serif" }}>Why Work With Us</h2>
                <p className="text-gray-500 text-lg">We&apos;re building a culture of high performance, autonomy, and tangible results.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
              {CULTURE_PILLARS.map((pillar, index) => (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-sm font-bold text-[#0F9ED9] tracking-widest">{pillar.number}</span>
                    <div className="w-10 h-10 bg-[#0F9ED9]/10 rounded-lg flex items-center justify-center">
                      <i className={`${pillar.icon} text-[#0F9ED9] text-xl`} />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold mb-4" style={{ fontFamily: "'Inter', sans-serif" }}>{pillar.title}</h3>
                  <p className="text-gray-500 leading-relaxed">
                    {pillar.copy}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Section 3: Key Functional Teams */}
        <section className="px-6 lg:px-16 max-w-7xl mx-auto mb-32">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6" style={{ fontFamily: "'Inter', sans-serif" }}>Departments We Build</h2>
            <p className="text-gray-500 text-lg">Our organizational footprint spans across three core practice areas, each vital to our clients&apos; success.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {FUNCTIONAL_TEAMS.map((team, index) => (
              <motion.div
                key={team.title}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative overflow-hidden bg-[#1D3540] p-8 rounded-3xl text-white"
              >
                <div className="relative z-10">
                  <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-[#0F9ED9] transition-colors duration-300">
                    <i className={`${team.icon} text-white text-2xl`} />
                  </div>
                  <h3 className="text-xl font-bold mb-4 leading-tight" style={{ fontFamily: "'Inter', sans-serif" }}>{team.title}</h3>
                  <div className="mb-8">
                    <h4 className="text-[10px] font-bold uppercase tracking-widest text-[#0F9ED9] mb-2">Focus</h4>
                    <p className="text-gray-400 text-sm leading-relaxed">{team.focus}</p>
                  </div>
                  <div>
                    <h4 className="text-[10px] font-bold uppercase tracking-widest text-[#0F9ED9] mb-3">Common Skillsets</h4>
                    <div className="flex flex-wrap gap-2">
                      {team.skills.map(skill => (
                        <span key={skill} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[11px] font-medium text-gray-300">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                {/* Background decorative element */}
                <div className="absolute -bottom-12 -right-12 w-32 h-32 bg-[#0F9ED9]/10 rounded-full blur-3xl group-hover:bg-[#0F9ED9]/20 transition-colors duration-500" />
              </motion.div>
            ))}
          </div>
        </section>

        {/* Section 4: General Application Form */}
        <section className="px-6 lg:px-16 max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ fontFamily: "'Inter', sans-serif" }}>Submit Your Profile</h2>
            <p className="text-gray-500 text-lg">
              Don&apos;t see a specific opening that fits your background? We welcome talent year-round. Submit your information below to join our talent network.
            </p>
          </div>

          <CareersForm />
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default CareersPage;
