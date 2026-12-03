import NavBar from '../../home/components/NavBar';
import Footer from '../../home/components/Footer';
import HeroSection from './components/HeroSection';
import TheProblemSection from './components/TheProblemSection';
import WhatWeAnalyzeSection from './components/WhatWeAnalyzeSection';
import TwoAudiencesSection from './components/TwoAudiencesSection';
import KeyLeversSection from './components/KeyLeversSection';
import WhatWeTypicallyFindSection from './components/WhatWeTypicallyFindSection';
import DualPurposeSection from './components/DualPurposeSection';
import WhyTruParcelSection from './components/WhyTruParcelSection';
import FaqSection from './components/FaqSection';
import CtaSection from './components/CtaSection';

export default function ShippingStrategyPage() {
  return (
    <div className="overflow-x-hidden">
      <title>Parcel Shipping Strategy &amp; Cost Optimization | TruParcel</title>
      <meta
        name="description"
        content="Carrier mix and service levels shape every parcel dollar you spend. TruParcel gives you a data-backed strategy across carriers so you can save 20–30% on average."
      />
      <meta
        name="keywords"
        content="ups pricing strategy, fedex pricing strategy, usps pricing strategy, dhl pricing strategy, parcel strategy, strategy to save on shipping, shipping cost optimization, parcel shipping optimization, reduce shipping costs, shipping cost reduction strategy, carrier mix optimization, dimensional weight optimization, zone skipping strategy, e-commerce shipping strategy, shipping profile analysis, packaging optimization shipping, how does dimensional weight pricing work, what is zone skipping shipping, how to optimize shipping zones, carrier mix strategy logistics, how to lower shipping costs for business"
      />
      <NavBar />
      <main>
        <HeroSection />
        <TheProblemSection />
        <WhatWeAnalyzeSection />
        <TwoAudiencesSection />
        <KeyLeversSection />
        <WhatWeTypicallyFindSection />
        <DualPurposeSection />
        <WhyTruParcelSection />
        <FaqSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
}
