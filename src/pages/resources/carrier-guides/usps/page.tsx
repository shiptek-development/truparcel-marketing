import NavBar from '../../../home/components/NavBar';
import Footer from '../../../home/components/Footer';
import UspsPageHeader from './components/UspsPageHeader';
import SurchargesSection from './components/SurchargesSection';
import BillingErrorsSection from './components/BillingErrorsSection';
import RefundsSection from './components/RefundsSection';
import ContractsSection from './components/ContractsSection';
import StrengthsWeaknessesSection from './components/StrengthsWeaknessesSection';
import RelatedGuidesSection from './components/RelatedGuidesSection';
import PageFooterCta from './components/PageFooterCta';

// Article, Breadcrumb, and FAQ schema for this page are injected server-side
// by the Cloudflare Worker (see worker/index.ts + worker/page-meta.json,
// generated from scripts/generate-page-meta.js). They used to be duplicated
// here as client-only <script> tags, which only rendered post-hydration —
// invisible to non-JS crawlers (most AI crawlers, Google's first pass).
// Removed 2026-07-24; do not re-add without also removing the server-side copy.

export default function UspsCarrierGuidePage() {
  return (
    <div className="overflow-x-hidden">
      <title>USPS Carrier Guide — Pricing &amp; Billing Errors | TruParcel</title>
      <meta
        name="description"
        content="Everything businesses shipping with USPS need to know — pricing structures, no residential surcharge advantage, common billing errors, the refund claims process, and how USPS compares to UPS and FedEx."
      />
      <meta
        name="keywords"
        content="USPS pricing, USPS billing errors, USPS refund claims, USPS NSA, USPS vs UPS vs FedEx, USPS carrier guide, business shipping USPS"
      />
      <NavBar />
      <main>
        <UspsPageHeader />
        <SurchargesSection />
        <BillingErrorsSection />
        <RefundsSection />
        <ContractsSection />
        <StrengthsWeaknessesSection />
        <RelatedGuidesSection />
        <PageFooterCta />
      </main>
      <Footer />
    </div>
  );
}
