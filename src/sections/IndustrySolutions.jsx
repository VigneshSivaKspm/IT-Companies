import React from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { IndustrySelector } from '../components/IndustrySelector';

export function IndustrySolutions() {
  return (
    <section
      id="solutions"
      className="bg-[#EEF0FF] text-[#111827] section-padding border-t border-b border-[#DCE2EF]"
    >
      <div className="section-container space-y-12">
        <SectionHeading
          theme="light"
          eyebrow="Industry-Specific Solutions"
          title="Different Industries. One Engineering Mindset."
          description="Select an industry sector to inspect illustrative software capabilities, operational interface concepts, and domain-tailored digital solutions."
        />
        <IndustrySelector />
      </div>
    </section>
  );
}
