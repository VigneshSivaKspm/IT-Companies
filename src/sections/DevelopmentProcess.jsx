import React from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { DevelopmentRoadmap } from '../components/DevelopmentRoadmap';
import { DigitalNexus } from '../components/DigitalNexus';

export function DevelopmentProcess() {
  return (
    <section
      id="process"
      className="relative bg-[#10182B] text-white section-padding overflow-hidden"
    >
      <div className="hidden lg:block absolute right-0 bottom-0 w-[680px] opacity-25 pointer-events-none">
        <DigitalNexus variant="banner" />
      </div>
      <div className="relative z-10 section-container space-y-12">
        <SectionHeading
          theme="dark"
          eyebrow="Product Development Methodology"
          title="From the First Conversation to the Final Pixel."
          description="A structured seven-stage engineering lifecycle connecting discovery, strategy, design, implementation, validation, release preparation, and ongoing product evolution."
        />
        <DevelopmentRoadmap />
      </div>
    </section>
  );
}
