import NavBar from '../../../home/components/NavBar';
import Footer from '../../../home/components/Footer';
import DhlPageHeader from './components/DhlPageHeader';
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

export default function DhlCarrierGuidePage() {
  return (
    <div className="overflow-x-hidden">
      <title>DHL Carrier Guide — Surcharges &amp; Contracts | TruParcel</title>
      <meta
        name="description"
        content="Everything businesses shipping with DHL need to know — surcharge structures, common billing errors, the money-back guarantee claims process, how DHL agreements work, and where DHL compares to FedEx and UPS for international shipping."
      />
      <meta
        name="keywords"
        content="DHL surcharges, DHL billing errors, DHL contract analysis, DHL money-back guarantee, DHL carrier guide, international shipping DHL"
      />
      <NavBar />
      <main>
        <DhlPageHeader />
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
