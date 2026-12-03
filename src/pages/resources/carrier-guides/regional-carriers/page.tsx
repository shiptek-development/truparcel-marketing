import NavBar from '../../../home/components/NavBar';
import Footer from '../../../home/components/Footer';
import RegionalCarriersPageHeader from './components/RegionalCarriersPageHeader';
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

export default function RegionalCarriersGuidePage() {
  return (
    <div className="overflow-x-hidden">
      <title>Regional Carriers Guide — OnTrac, LSO &amp; More | TruParcel</title>
      <meta
        name="description"
        content="Complete guide to regional parcel carriers — OnTrac, LSO, Spee-Dee, and others — pricing, billing errors, claims, agreements, and carrier mix strategy."
      />
      <meta
        name="keywords"
        content="regional parcel carriers, OnTrac, LSO shipping, Spee-Dee delivery, regional carrier guide, regional carrier vs UPS FedEx"
      />
      <NavBar />
      <main>
        <RegionalCarriersPageHeader />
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
