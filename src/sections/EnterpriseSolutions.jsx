import React from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { EnterprisePreview } from '../components/EnterprisePreview';

export function EnterpriseSolutions() {
  return (
    <section
      id="enterprise"
      className="relative bg-[#080D1C] text-white section-padding overflow-hidden"
    >
      <div className="absolute inset-0 bg-tech-grid-dark opacity-50 pointer-events-none" aria-hidden="true" />
      <div className="relative z-10 section-container space-y-12">
        <SectionHeading
          theme="dark"
          eyebrow="Enterprise Software Concepts"
          title="One Connected View of Your Business."
          description="Switch between eight illustrative enterprise software modules to preview how CRM, ERP, billing, inventory, HR, tasks, analytics, and customer support can live within a unified interface."
        />
        <EnterprisePreview />
      </div>
    </section>
  );
}
