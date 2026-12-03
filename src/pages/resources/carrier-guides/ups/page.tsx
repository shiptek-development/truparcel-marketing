import NavBar from '../../../home/components/NavBar';
import Footer from '../../../home/components/Footer';
import UpsPageHeader from './components/UpsPageHeader';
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

export default function UpsCarrierGuidePage() {
  return (
    <div className="overflow-x-hidden">
      <title>UPS Carrier Guide — Surcharges &amp; Contracts | TruParcel</title>
      <meta
        name="description"
        content="UPS surcharges, billing errors, refund claims, contract negotiation, and how UPS compares to FedEx — what high-volume business shippers need to know."
      />
      <meta
        name="keywords"
        content="UPS surcharges, UPS billing errors, UPS contract analysis, UPS refund claims, UPS carrier guide, high-volume UPS shipping"
      />
      <NavBar />
      <main>
        <UpsPageHeader />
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
