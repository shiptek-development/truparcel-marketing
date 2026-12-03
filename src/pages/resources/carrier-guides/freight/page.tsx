import NavBar from '../../../home/components/NavBar';
import Footer from '../../../home/components/Footer';
import FreightPageHeader from './components/FreightPageHeader';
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

export default function FreightGuidePage() {
  return (
    <div className="overflow-x-hidden">
      <title>Freight Guide — LTL Accessorials, Billing &amp; Claims | TruParcel</title>
      <meta
        name="description"
        content="Complete freight guide for business shippers — LTL accessorial charges, billing errors, Carmack Amendment claims, tariff pricing, and FAK provisions."
      />
      <meta
        name="keywords"
        content="LTL freight guide, freight accessorial charges, freight billing errors, Carmack Amendment, freight class, FAK freight, LTL vs FTL"
      />
      <NavBar />
      <main>
        <FreightPageHeader />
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
