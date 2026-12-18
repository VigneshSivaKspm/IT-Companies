import React from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { ArchitectureDiagram } from '../components/ArchitectureDiagram';

export function SoftwareArchitecture() {
  return (
    <section
      id="architecture"
      className="bg-[#F7F8FC] text-[#111827] section-padding border-t border-[#DCE2EF]"
    >
      <div className="section-container space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7">
            <SectionHeading
              theme="light"
              eyebrow="Software Architecture"
              title="Designed as Systems. Built as Experiences."
            />
          </div>
          <p className="lg:col-span-5 text-body-lead text-[#526079]" data-aos="fade-up">
            Effective software architecture considers how digital experiences, application logic,
            information and infrastructure work together. Technology selection should depend on
            business requirements, project complexity, operational constraints and long-term
            maintainability.
          </p>
        </div>

        <ArchitectureDiagram />
      </div>
    </section>
  );
}
