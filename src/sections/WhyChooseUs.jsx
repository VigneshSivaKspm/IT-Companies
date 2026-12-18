import React from 'react';
import { WHY_CHOOSE_DATA } from '../data/statistics';
import { SectionHeading } from '../components/SectionHeading';
import { BrowserMockup } from '../components/BrowserMockup';

export function WhyChooseUs() {
  return (
    <section
      id="why-choose"
      className="bg-[#F7F8FC] text-[#111827] section-padding border-t border-[#DCE2EF]"
    >
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Sticky Editorial Anchor & Supporting Illustration */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-8">
            <SectionHeading
              theme="light"
              eyebrow="Why Choose LEO Technologies"
              title="More Than Development. A Technology Perspective."
              description="Eight engineering and product principles that guide how software concepts are scoped, designed, built, and maintained."
            />

            <BrowserMockup title="engineering.principles.brief" badge="Perspective" theme="dark">
              <div className="p-5 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-tech text-[#22D3EE]">ENGINEERING CHECKLIST</span>
                  <span className="font-tech text-[#34D399]">8 Core Pillars</span>
                </div>
                <div className="space-y-2">
                  {[
                    'Business-Requirement Alignment',
                    'Maintainable Component Architecture',
                    'Human-Supervised AI Guardrails',
                    'Long-Term Lifecycle Ownership',
                  ].map((line, i) => (
                    <div
                      key={line}
                      className="flex items-center justify-between rounded-[8px] bg-[#19243B] px-3 py-2 text-xs text-white"
                    >
                      <span>{line}</span>
                      <span className="font-tech text-[10px] text-[#A78BFA]">P0{i + 1}</span>
                    </div>
                  ))}
                </div>
              </div>
            </BrowserMockup>
          </div>

          {/* Right Asymmetric Numbered List */}
          <div className="lg:col-span-7 divide-y divide-[#DCE2EF] border-t border-b border-[#DCE2EF]">
            {WHY_CHOOSE_DATA.map((item, idx) => (
              <div
                key={item.number}
                data-aos="fade-up"
                data-aos-delay={Math.min(idx * 45, 220)}
                className="py-6 sm:py-7 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-6 items-baseline"
              >
                <span className="sm:col-span-2 font-display text-3xl sm:text-4xl font-bold text-[#4338CA]/30">
                  {item.number}
                </span>
                <div className="sm:col-span-10 space-y-1.5">
                  <h3 className="font-display text-xl font-semibold text-[#111827]">
                    {item.title}
                  </h3>
                  <p className="text-sm sm:text-base text-[#526079] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
