import React from 'react';
import { SectionHeading } from '../components/SectionHeading';

const PILLARS = [
  {
    number: '01',
    title: 'Create',
    description:
      'Design and develop meaningful digital products around customer and business requirements.',
  },
  {
    number: '02',
    title: 'Connect',
    description:
      'Bring together business processes, information and software experiences through appropriate technology architecture.',
  },
  {
    number: '03',
    title: 'Evolve',
    description:
      'Explore automation, artificial intelligence and continuous improvement opportunities as business requirements change.',
  },
];

export function DigitalTransformation() {
  return (
    <section
      id="transformation"
      className="relative bg-[#F7F8FC] text-[#111827] section-padding overflow-hidden"
    >
      <div className="absolute inset-0 bg-tech-grid-light opacity-70 pointer-events-none" aria-hidden="true" />

      <div className="relative z-10 section-container space-y-14">
        {/* Asymmetric Editorial Top */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <div className="lg:col-span-7">
            <SectionHeading
              theme="light"
              eyebrow="Digital Transformation"
              title="Technology That Moves Business Forward."
            />
          </div>
          <div className="lg:col-span-5 space-y-4 text-body-lead text-[#526079]" data-aos="fade-up" data-aos-delay="100">
            <p>
              Modern businesses need more than individual software tools. They need digital
              experiences, connected workflows and technology systems that work together.
            </p>
            <p className="text-sm sm:text-base">
              LEO Technologies demonstrates an integrated approach to digital transformation,
              combining product strategy, experience design, software engineering and intelligent
              automation. From customer-facing websites to enterprise software concepts, our
              demonstration capabilities represent the possibilities of modern business technology.
            </p>
          </div>
        </div>

        {/* Connected Transformation Diagram Strip */}
        <div
          className="hidden md:flex items-center justify-between px-6 py-4 rounded-[14px] bg-white border border-[#DCE2EF]"
          data-aos="fade-up"
        >
          <span className="font-tech text-xs text-[#4338CA]">01. CREATE</span>
          <span className="flex-1 mx-4 h-[1px] bg-gradient-to-r from-[#4338CA] via-[#6366F1] to-[#22D3EE]" aria-hidden="true" />
          <span className="font-tech text-xs text-[#4338CA]">02. CONNECT</span>
          <span className="flex-1 mx-4 h-[1px] bg-gradient-to-r from-[#22D3EE] via-[#6366F1] to-[#4338CA]" aria-hidden="true" />
          <span className="font-tech text-xs text-[#4338CA]">03. EVOLVE</span>
        </div>

        {/* Three Distinct Editorial Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
          {PILLARS.map((pillar, idx) => (
            <div
              key={pillar.number}
              data-aos="fade-up"
              data-aos-delay={idx * 90}
              className="border-t-2 border-[#4338CA] pt-6 space-y-3"
            >
              <span className="font-display text-5xl sm:text-6xl font-bold text-[#4338CA]/18 block leading-none">
                {pillar.number}
              </span>
              <h3 className="text-feature-heading text-[#111827]">{pillar.title}</h3>
              <p className="text-sm sm:text-base text-[#526079] leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
