import NavBar from '../../home/components/NavBar';
import Footer from '../../home/components/Footer';
import HeroSection from './components/HeroSection';
import TheProblemSection from './components/TheProblemSection';
import WhatWeAnalyzeSection from './components/WhatWeAnalyzeSection';
import ThreeAudiencesSection from './components/ThreeAudiencesSection';
import MultiCarrierSection from './components/MultiCarrierSection';
import WhatWeFindSection from './components/WhatWeFindSection';
import WhyTruParcelSection from './components/WhyTruParcelSection';
import TestimonialSection from './components/TestimonialSection';
import FaqSection from './components/FaqSection';
import CtaSection from './components/CtaSection';

export default function ContractAnalysisPage() {
  return (
    <div className="overflow-x-hidden">
      <title>Carrier Contract Analysis — UPS, FedEx, USPS, DHL | TruParcel</title>
      <meta
        name="description"
        content="Carrier contracts bury cost drivers in surcharges and fine print. TruParcel equips you with clause-by-clause benchmarks so you enter renewal knowing what to ask."
      />
      <meta
        name="keywords"
        content="UPS contract, FedEx contract, USPS contract, DHL Express contract, parcel contract audit, shipping contract analysis, carrier contract review service"
      />
      <NavBar />
      <main>
        <HeroSection />
        <TheProblemSection />
        <WhatWeAnalyzeSection />
        <ThreeAudiencesSection />
        <MultiCarrierSection />
        <WhatWeFindSection />
        <WhyTruParcelSection />
        <TestimonialSection />
        <FaqSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
}
