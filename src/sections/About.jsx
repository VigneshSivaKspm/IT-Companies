import React from 'react';
import { SectionHeading } from '../components/SectionHeading';

const CORE_VALUES = [
  'Curiosity',
  'Engineering discipline',
  'Creative thinking',
  'Transparency',
  'Collaboration',
  'Continuous learning',
  'Responsible innovation',
  'Customer-focused design',
];

export function About() {
  return (
    <section
      id="about"
      className="relative bg-[#FFFFFF] text-[#111827] section-padding overflow-hidden"
    >
      <div className="absolute inset-0 bg-tech-grid-light opacity-55 pointer-events-none" aria-hidden="true" />

      <div className="relative z-10 section-container space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6 space-y-6">
            <SectionHeading
              theme="light"
              eyebrow="About LEO Technologies"
              title="Curiosity Drives Us. Engineering Defines Us."
            />

            <div className="space-y-4 text-body-lead text-[#526079]" data-aos="fade-up">
              <p>
                LEO Technologies is a demonstration technology company brand representing modern
                software engineering, digital product development and intelligent business
                solutions.
              </p>
              <p>
                Our concept brings together creative design, software architecture, application
                development, artificial intelligence and digital transformation within one cohesive
                technology experience.
              </p>
              <p className="text-sm sm:text-base">
                We believe meaningful technology begins with understanding the people, processes
                and business requirements it is intended to support. From customer-facing digital
                experiences to enterprise software concepts, LEO Technologies demonstrates how
                thoughtful engineering and professional design can work together.
              </p>
            </div>

            {/* Philosophy Quote */}
            <blockquote
              data-aos="fade-up"
              className="border-l-4 border-[#4338CA] pl-5 py-2 my-6"
            >
              <p className="font-display text-xl sm:text-2xl font-semibold text-[#111827] leading-snug">
                &ldquo;Technology is most valuable when it solves a meaningful problem.&rdquo;
              </p>
              <footer className="font-tech text-xs text-[#4338CA] uppercase tracking-wider mt-2">
                LEO Technologies — Corporate Philosophy
              </footer>
            </blockquote>
          </div>

          {/* Architectural Studio Visuals */}
          <div className="lg:col-span-6 space-y-5" data-aos="fade-up" data-aos-delay="120">
            <figure className="rounded-[22px] overflow-hidden border border-[#DCE2EF] shadow-[0_20px_50px_-24px_rgba(17,24,39,0.16)] bg-[#0B1224]">
              <img
                src="/images/about-workspace.svg"
                alt="Illustrative modern software engineering workstation with dual architecture monitors"
                width="800"
                height="540"
                loading="lazy"
                className="w-full h-auto block"
              />
              <figcaption className="px-4 py-2.5 bg-[#080D1C] text-[#B7C3D9] font-tech text-[11px]">
                Studio Environment Concept — Engineering Workstation
              </figcaption>
            </figure>

            <figure className="rounded-[22px] overflow-hidden border border-[#DCE2EF] shadow-[0_18px_40px_-22px_rgba(17,24,39,0.12)] bg-[#EEF0FF]">
              <img
                src="/images/about-collaboration.svg"
                alt="Illustrative product design and software engineering collaboration canvas"
                width="800"
                height="500"
                loading="lazy"
                className="w-full h-auto block"
              />
              <figcaption className="px-4 py-2.5 bg-[#F7F8FC] border-t border-[#DCE2EF] text-[#526079] font-tech text-[11px]">
                Cross-Disciplinary Collaboration — Design &amp; Systems Review
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Mission, Vision & Core Values */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-4">
          <div
            data-aos="fade-up"
            className="lg:col-span-4 rounded-[20px] bg-[#F7F8FC] border border-[#DCE2EF] p-6 sm:p-7 space-y-2.5"
          >
            <span className="text-tech-label text-[#4338CA]">Mission</span>
            <p className="text-sm sm:text-base text-[#111827] leading-relaxed">
              To represent a technology development approach that combines practical business
              understanding, creative digital experiences and maintainable software engineering.
            </p>
          </div>

          <div
            data-aos="fade-up"
            data-aos-delay="80"
            className="lg:col-span-4 rounded-[20px] bg-[#F7F8FC] border border-[#DCE2EF] p-6 sm:p-7 space-y-2.5"
          >
            <span className="text-tech-label text-[#4338CA]">Vision</span>
            <p className="text-sm sm:text-base text-[#111827] leading-relaxed">
              To demonstrate a future where businesses can adopt digital technology thoughtfully,
              improve operational experiences and explore emerging innovations with clarity.
            </p>
          </div>

          <div
            data-aos="fade-up"
            data-aos-delay="160"
            className="lg:col-span-4 rounded-[20px] bg-[#080D1C] text-white p-6 sm:p-7 space-y-3"
          >
            <span className="text-tech-label text-[#22D3EE]">Core Values</span>
            <div className="flex flex-wrap gap-2">
              {CORE_VALUES.map((val) => (
                <span
                  key={val}
                  className="text-xs px-3 py-1.5 rounded-[8px] bg-[#19243B] border border-white/10 text-[#B7C3D9]"
                >
                  {val}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
