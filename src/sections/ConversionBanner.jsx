import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Button } from '../components/Button';
import { DigitalNexus } from '../components/DigitalNexus';

export function ConversionBanner() {
  return (
    <section
      id="conversion"
      className="relative bg-[#080D1C] text-white py-20 sm:py-28 lg:py-32 overflow-hidden"
    >
      <div className="absolute inset-0 bg-tech-grid-dark opacity-50 pointer-events-none" aria-hidden="true" />
      <div
        className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[340px] pointer-events-none opacity-80"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(99,102,241,0.22) 0%, rgba(167,139,250,0.08) 45%, transparent 75%)',
        }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 flex items-center justify-center opacity-70 pointer-events-none">
        <DigitalNexus variant="banner" className="w-full max-w-6xl" />
      </div>

      <div className="relative z-10 section-container text-center max-w-4xl mx-auto space-y-6">
        <p className="text-tech-label text-[#22D3EE]" data-aos="fade-up">
          Digital Engineering Consultation Concept
        </p>
        <h2
          data-aos="fade-up"
          data-aos-delay="80"
          className="font-display font-bold text-3xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.04] text-white"
        >
          THE NEXT BIG
          <br />
          IDEA STARTS
          <br />
          <span className="tech-gradient-text">WITH A CONVERSATION.</span>
        </h2>
        <p
          data-aos="fade-up"
          data-aos-delay="140"
          className="text-body-lead text-[#B7C3D9] max-w-2xl mx-auto"
        >
          Explore digital product development, intelligent automation and modern software
          engineering concepts designed around the possibilities of your business.
        </p>
        <div
          data-aos="fade-up"
          data-aos-delay="200"
          className="flex flex-wrap items-center justify-center gap-4 pt-3"
        >
          <Button href="#contact" variant="primary-dark" icon={ArrowRight}>
            Start Your Digital Project
          </Button>
          <Button href="#services" variant="secondary-dark">
            Explore Our Capabilities
          </Button>
        </div>
      </div>
    </section>
  );
}
