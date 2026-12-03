import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import NavBar from './components/NavBar';
import HeroSection from './components/HeroSection';
import ClientsTickerSection from './components/ClientsTickerSection';
import ServicesSection from './components/ServicesSection';
import ProcessSection from './components/ProcessSection';
import BenefitsSection from './components/BenefitsSection';
import TestimonialsSection from './components/TestimonialsSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function HomePage() {
  const location = useLocation();

  useEffect(() => {
    const scrollTo = (location.state as { scrollTo?: string } | null)?.scrollTo;
    if (scrollTo) {
      // Give the page a moment to fully render before scrolling
      const timer = setTimeout(() => {
        const el = document.querySelector(scrollTo);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
      return () => clearTimeout(timer);
    }
  }, [location.state]);

  return (
    <div className="overflow-x-hidden">
      <NavBar />
      <main>
        <HeroSection />
        <ClientsTickerSection />
        <ServicesSection />
        <ProcessSection />
        <BenefitsSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
