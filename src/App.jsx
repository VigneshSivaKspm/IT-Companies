import React, { useEffect, useState } from 'react';
import AOS from 'aos';
import { ArrowUp } from 'lucide-react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Hero } from './sections/Hero';
import { CapabilityStrip } from './sections/CapabilityStrip';
import { DigitalTransformation } from './sections/DigitalTransformation';
import { Services } from './sections/Services';
import { ArtificialIntelligence } from './sections/ArtificialIntelligence';
import { Portfolio } from './sections/Portfolio';
import { IndustrySolutions } from './sections/IndustrySolutions';
import { TechnologyStack } from './sections/TechnologyStack';
import { SoftwareArchitecture } from './sections/SoftwareArchitecture';
import { DevelopmentProcess } from './sections/DevelopmentProcess';
import { ProductDesign } from './sections/ProductDesign';
import { EnterpriseSolutions } from './sections/EnterpriseSolutions';
import { EngagementModels } from './sections/EngagementModels';
import { QualityAndSecurity } from './sections/QualityAndSecurity';
import { About } from './sections/About';
import { Statistics } from './sections/Statistics';
import { WhyChooseUs } from './sections/WhyChooseUs';
import { Team } from './sections/Team';
import { Insights } from './sections/Insights';
import { Testimonials } from './sections/Testimonials';
import { FAQ } from './sections/FAQ';
import { ConversionBanner } from './sections/ConversionBanner';
import { Contact } from './sections/Contact';

export default function App() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    AOS.init({
      duration: 800,
      easing: 'ease-out-cubic',
      once: true,
      offset: 60,
      mirror: false,
      disable: prefersReduced,
    });

    const onScroll = () => {
      setShowTop(window.scrollY > 700);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Header />

      <main id="main-content" className="flex-1">
        <Hero />
        <CapabilityStrip />
        <DigitalTransformation />
        <Services />
        <ArtificialIntelligence />
        <Portfolio />
        <IndustrySolutions />
        <TechnologyStack />
        <SoftwareArchitecture />
        <DevelopmentProcess />
        <ProductDesign />
        <EnterpriseSolutions />
        <EngagementModels />
        <QualityAndSecurity />
        <About />
        <Statistics />
        <WhyChooseUs />
        <Team />
        <Insights />
        <Testimonials />
        <FAQ />
        <ConversionBanner />
        <Contact />
      </main>

      <Footer />

      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Back to top"
          className="fixed bottom-5 right-5 z-30 min-w-[44px] min-h-[44px] rounded-[12px] bg-[#080D1C]/90 hover:bg-[#4338CA] text-white border border-white/15 shadow-lg inline-flex items-center justify-center transition-colors backdrop-blur"
        >
          <ArrowUp className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
