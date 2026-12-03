import NavBar from '../../home/components/NavBar';
import Footer from '../../home/components/Footer';
import HeroSection from './components/HeroSection';
import TheProblemSection from './components/TheProblemSection';
import WhatWeBringSection from './components/WhatWeBringSection';
import ThreeAudiencesSection from './components/ThreeAudiencesSection';
import HowItWorksSection from './components/HowItWorksSection';
import MultiCarrierSection from './components/MultiCarrierSection';
import WhatChangesSection from './components/WhatChangesSection';
import VolumeTierSection from './components/VolumeTierSection';
import WhyTruParcelSection from './components/WhyTruParcelSection';
import TestimonialSection from './components/TestimonialSection';
import FaqSection from './components/FaqSection';
import CtaSection from './components/CtaSection';

export default function RateNegotiationPage() {
  return (
    <div className="overflow-x-hidden">
      <title>Parcel Rate Negotiation — Lower Your Shipping Costs | TruParcel</title>
      <meta
        name="description"
        content="Carriers negotiate daily; most shippers don't. TruParcel equips you with market benchmarks and a clear plan, so you can save 20–30% on average. No upfront cost."
      />
      <meta
        name="keywords"
        content="parcel contract negotiation, FedEx contract negotiation, UPS contract negotiation, DHL contract negotiation, USPS contract negotiation, carrier rate negotiation service, shipping contract negotiation"
      />
      <NavBar />
      <main>
        <HeroSection />
        <TheProblemSection />
        <WhatWeBringSection />
        <ThreeAudiencesSection />
        <HowItWorksSection />
        <MultiCarrierSection />
        <WhatChangesSection />
        <VolumeTierSection />
        <WhyTruParcelSection />
        <TestimonialSection />
        <FaqSection />
        <CtaSection />
      </main>
      <Footer />
    </div>
  );
}
