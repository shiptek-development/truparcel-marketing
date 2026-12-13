import NavBar from '../../home/components/NavBar';
import Footer from '../../home/components/Footer';
import HeroSection from './components/HeroSection';
import WhatIsAuditingSection from './components/WhatIsAuditingSection';
import SoftwareVsServiceSection from './components/SoftwareVsServiceSection';
import HowItWorksSection from './components/HowItWorksSection';
import WhatWeCatchSection from './components/WhatWeCatchSection';
import CaseStudyCallout from './components/CaseStudyCallout';
import WhyTruParcelSection from './components/WhyTruParcelSection';
import TestimonialSection from './components/TestimonialSection';
import WhoWeWorkWithSection from './components/WhoWeWorkWithSection';
import FaqSection from './components/FaqSection';
import CtaSection from './components/CtaSection';

export default function RefundAuditingPage() {
    return (
        <div className="overflow-x-hidden">
            <title>Parcel Invoice Auditing — Recover Overcharges | TruParcel</title>
            <meta
                name="description"
                content="Carrier invoices hide billing errors and missed refunds. TruParcel gives you visibility into every UPS, FedEx &amp; USPS charge so you recover what you're owed."
            />
            <meta
                name="keywords"
                content="parcel audit service, parcel audit software, parcel audit company, parcel audit companies, small parcel auditing software"
            />
            <NavBar />
            <main>
                <HeroSection />
                <WhatIsAuditingSection />
                <SoftwareVsServiceSection />
                <HowItWorksSection />
                <WhatWeCatchSection />
                <CaseStudyCallout />
                <WhyTruParcelSection />
                <TestimonialSection />
                <WhoWeWorkWithSection />
                <FaqSection />
                <CtaSection />
            </main>
            <Footer />
        </div>
    );
}
