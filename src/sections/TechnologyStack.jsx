import React from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { TechnologyTabs } from '../components/TechnologyTabs';

export function TechnologyStack() {
  return (
    <section
      id="technology"
      className="relative bg-[#080D1C] text-white section-padding overflow-hidden"
    >
      <div className="absolute inset-0 bg-tech-grid-dark opacity-50 pointer-events-none" aria-hidden="true" />
      <div className="relative z-10 section-container space-y-12">
        <SectionHeading
          theme="dark"
          eyebrow="Engineering Ecosystem"
          title="Modern Tools. Thoughtful Engineering."
          description="Explore how frontend frameworks, mobile toolkits, backend runtimes, databases, AI libraries, and cloud platforms map to clear engineering responsibilities."
        />
        <TechnologyTabs />
      </div>
    </section>
  );
}
