import React from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { ServiceExplorer } from '../components/ServiceExplorer';

export function Services() {
  return (
    <section
      id="services"
      className="bg-[#EEF0FF] text-[#111827] section-padding border-t border-b border-[#DCE2EF]"
    >
      <div className="section-container space-y-12">
        <SectionHeading
          theme="light"
          eyebrow="Technology Services"
          title="Everything Your Digital Future Needs."
          description="Explore a comprehensive demonstration portfolio of technology services covering digital experiences, software engineering, intelligent automation and enterprise transformation."
        />
        <ServiceExplorer />
      </div>
    </section>
  );
}
