import { motion } from 'framer-motion';
import NavBar from '../home/components/NavBar';
import Footer from '../home/components/Footer';
import { brand } from '@/config/brand';

export default function PrivacyPage() {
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
              Legal
            </span>
            <h1
              className="mt-4 text-4xl sm:text-5xl font-bold text-white leading-tight"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              Privacy Policy
            </h1>
            <p className="mt-5 text-base text-white/55 max-w-xl mx-auto leading-relaxed">
              Effective Date: February 10, 2025
            </p>
          </motion.div>
        </div>
      </section>

      {/* Content */}
      <section className="py-20 bg-white">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="max-w-3xl mx-auto px-6 lg:px-8 prose prose-gray prose-headings:font-bold prose-headings:text-[#2E4F5F] prose-a:text-[#0F9ED9] prose-a:no-underline hover:prose-a:underline"
        >
          <p>
            Welcome to TruParcel.com ("we," "our," or "us"). Your privacy is important to us. This
            Privacy Policy explains how we collect, use, disclose, and safeguard your information
            when you visit our website. Please read this policy carefully. If you do not agree with
            the terms, do not access the site.
          </p>

          <h2>1. Information We Collect</h2>
          <p>We may collect information about you in a variety of ways:</p>

          <h3>1.1 Personal Information</h3>
          <p>
            When you interact with us, we may collect information such as your name, email address,
            phone number, shipping information, and payment details. Email addresses are collected
            only when provided directly by users through our online form or over the phone.
          </p>

          <h3>1.2 Non-Personal Information</h3>
          <p>
            We may automatically collect information about your device, browsing actions, and usage
            patterns, including your IP address, browser type, operating system, and the pages you
            visit.
          </p>

          <h3>1.3 Cookies and Online Data Partners</h3>
          <p>
            When you visit or log in to our website, cookies and similar technologies may be used by
            our online data partners or vendors to associate these activities with other personal
            information they or others have about you, including by association with your email.
          </p>
          <p>
            We (or service providers on our behalf) may then send communications and marketing to
            these emails. You may opt out of receiving this advertising by visiting:{' '}
            <a href="https://app.retention.com/optout" target="_blank" rel="noopener noreferrer">
              https://app.retention.com/optout
            </a>
          </p>

          <h2>2. How We Use Your Information</h2>
          <p>We use the information we collect for various purposes, including:</p>
          <ul>
            <li>To provide and manage our services.</li>
            <li>To process transactions and send related information.</li>
            <li>To personalize your experience on our site.</li>
            <li>To improve our website and customer service.</li>
            <li>To contact you regarding your inquiry or follow up with our sales team.</li>
            <li>To comply with legal obligations.</li>
          </ul>

          <h2>3. Sharing Your Information</h2>
          <p>We may share your information:</p>
          <ul>
            <li>With service providers and partners who assist us in delivering our services.</li>
            <li>When required by law or to respond to legal processes.</li>
            <li>
              To protect our rights, privacy, safety, or property, or that of others.
            </li>
            <li>With your consent or at your direction.</li>
          </ul>

          <h2>4. Data Retention</h2>
          <p>
            We retain your personal information only as long as necessary to fulfill the purposes
            outlined in this policy, unless a longer retention period is required by law.
          </p>

          <h2>5. Your Privacy Choices</h2>
          <ul>
            <li>
              <strong>Opt-Out:</strong> You may opt out of receiving promotional communications by
              following the unsubscribe instructions in those messages.
            </li>
            <li>
              <strong>Access and Update:</strong> Contact us if you need to access or update your
              personal information.
            </li>
          </ul>

          <h2>6. Security</h2>
          <p>
            We use reasonable administrative, technical, and physical measures to protect your
            information. However, no method of transmission or storage is completely secure. Use the
            site at your own risk.
          </p>

          <h2>7. Third-Party Services</h2>
          <p>
            Our website may contain links to third-party services. We are not responsible for their
            privacy practices or content. We encourage you to review their privacy policies.
          </p>

          <h2>8. Children's Privacy</h2>
          <p>
            Our website is not intended for children under 13. We do not knowingly collect personal
            information from children under 13. If you believe we have collected such information,
            contact us to delete it.
          </p>

          <h2>9. Changes to This Privacy Policy</h2>
          <p>
            We may update this policy from time to time. Changes will be posted on this page with
            the updated effective date. Please review it regularly.
          </p>

          <h2>10. Contact Us</h2>
          <p>If you have questions about this Privacy Policy, contact us at:</p>
          <p>
            TruParcel
            <br />
            <a href="tel:8447744779">844-774-4779</a>
            <br />
            <a href={`mailto:${brand.email}`}>{brand.email}</a>
          </p>

          <p>Thank you for trusting TruParcel with your information.</p>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
}
