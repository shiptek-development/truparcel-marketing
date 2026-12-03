import { useState, useEffect } from 'react';
import NavBar from '../../home/components/NavBar';
import Footer from '../../home/components/Footer';
import GriPageHeader from './components/GriPageHeader';
import Gri2026Summary from './components/Gri2026Summary';
import HistoricalDataSection from './components/HistoricalDataSection';
import ResponseActionsSection from './components/ResponseActionsSection';
import ArchiveSection from './components/ArchiveSection';
import FaqSection from './components/FaqSection';
import GriCtaSection from './components/GriCtaSection';

// Article, Breadcrumb, FAQ, and Dataset schema for this page are injected
// server-side by the Cloudflare Worker (see worker/index.ts +
// worker/page-meta.json, generated from scripts/generate-page-meta.js). They
// used to be duplicated here as client-only <script> tags, which only
// rendered post-hydration — invisible to non-JS crawlers (most AI crawlers,
// Google's first pass). Removed 2026-07-24; do not re-add without also
// removing the server-side copy.

export default function GriReportPage() {
  const [selectedYear, setSelectedYear] = useState(2026);

  useEffect(() => {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: 'gri_report_viewed' });
  }, []);

  return (
    <div className="overflow-x-hidden">
      <title>UPS &amp; FedEx General Rate Increase 2026 — GRI Report &amp; Historical Data | TruParcel</title>
      <meta
        name="description"
        content="Download the 2026 UPS and FedEx GRI report and explore historical rate increase data from 2016–2026. See the cumulative impact of annual carrier rate increases — and what high-volume shippers can do about it."
      />
      <meta
        name="keywords"
        content="UPS GRI 2026, FedEx GRI 2026, UPS general rate increase 2026, FedEx general rate increase 2026, UPS FedEx rate increase 2026, carrier general rate increase, parcel GRI report, UPS rate increase history, FedEx rate increase history, how to respond to carrier GRI, UPS FedEx rate increase history"
      />
      <meta name="last-modified" content="2026-01-01" />
      <meta property="og:title" content="UPS &amp; FedEx General Rate Increase 2026 — GRI Report | TruParcel" />
      <meta
        property="og:description"
        content="The 2026 GRI report with historical rate data from 2016–2026. What changed, what it costs, and what high-volume shippers can do about it."
      />
      <meta property="og:type" content="article" />
      <NavBar />
      <main>
        <GriPageHeader selectedYear={selectedYear} onSelectYear={setSelectedYear} />
        <Gri2026Summary />
        <HistoricalDataSection />
        <ResponseActionsSection />
        <ArchiveSection />
        <FaqSection />
        <GriCtaSection />
      </main>
      <Footer />
    </div>
  );
}
