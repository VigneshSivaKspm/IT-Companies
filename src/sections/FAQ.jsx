import React from 'react';
import { SectionHeading } from '../components/SectionHeading';
import { FAQAccordion } from '../components/FAQAccordion';

export function FAQ() {
  return (
    <section
      id="faq"
      className="bg-[#F7F8FC] text-[#111827] section-padding border-t border-[#DCE2EF]"
    >
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-4">
            <SectionHeading
              theme="light"
              eyebrow="Frequently Asked Questions"
              title="Good Questions. Clear Technology Answers."
              description="Straightforward explanations about software customisation, technologies, artificial intelligence guardrails, maintenance, and the demonstration scope of this website."
            />
          </div>
          <div className="lg:col-span-8" data-aos="fade-up">
            <FAQAccordion />
          </div>
        </div>
      </div>
    </section>
  );
}
