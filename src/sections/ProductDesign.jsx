import React from 'react';
import { ArrowRight } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { Button } from '../components/Button';
import { MobileMockup } from '../components/MobileMockup';

const DESIGN_PRINCIPLES = [
  {
    title: 'Human-Centred Thinking',
    description: 'Understand user needs and practical interaction requirements.',
  },
  {
    title: 'Clarity Before Complexity',
    description: 'Organise information so that digital experiences remain understandable.',
  },
  {
    title: 'Visual Consistency',
    description: 'Maintain coherent typography, colours, components and spacing.',
  },
  {
    title: 'Responsive Experiences',
    description: 'Design interfaces for different devices and usage environments.',
  },
  {
    title: 'Accessible Interaction',
    description: 'Consider keyboard navigation, readable content and accessible controls.',
  },
  {
    title: 'Purposeful Motion',
    description: 'Use animation to communicate hierarchy and interaction rather than decoration.',
  },
];

export function ProductDesign() {
  return (
    <section
      id="design"
      className="bg-[#FFFFFF] text-[#111827] section-padding border-t border-[#DCE2EF]"
    >
      <div className="section-container space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7">
            <SectionHeading
              theme="light"
              eyebrow="UI/UX &amp; Digital Product Design"
              title="Beautiful Is Only the Beginning."
            />
          </div>
          <div className="lg:col-span-5 space-y-4" data-aos="fade-up">
            <p className="text-body-lead text-[#526079]">
              Good digital product design brings together visual quality, usability and business
              objectives. LEO Technologies demonstrates how structured design systems and thoughtful
              interface decisions can support consistent digital experiences.
            </p>
            <Button href="#contact" variant="primary-light" icon={ArrowRight}>
              Explore Our Design Approach
            </Button>
          </div>
        </div>

        {/* Design-Studio Canvas */}
        <div
          data-aos="fade-up"
          className="rounded-[24px] bg-[#F7F8FC] border border-[#DCE2EF] p-5 sm:p-8 lg:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
        >
          {/* Low-fi Wireframe + Design Tokens */}
          <div className="lg:col-span-4 space-y-4">
            <div className="rounded-[16px] bg-white border border-[#DCE2EF] p-5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-tech text-[10px] uppercase text-[#4338CA]">
                  01. Low-Fidelity Wireframe
                </span>
                <span className="font-tech text-[10px] text-[#526079]">Grid: 8px</span>
              </div>
              <div className="space-y-2">
                <div className="h-4 w-3/4 rounded bg-[#DCE2EF]" />
                <div className="h-16 rounded-[8px] border border-dashed border-[#94A3B8] flex items-center justify-center font-tech text-[10px] text-[#526079]">
                  Hero Content Slot
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="h-10 rounded bg-[#EEF0FF]" />
                  <div className="h-10 rounded bg-[#EEF0FF]" />
                </div>
              </div>
            </div>

            {/* Typography & Colour System */}
            <div className="rounded-[16px] bg-white border border-[#DCE2EF] p-5 space-y-3">
              <span className="font-tech text-[10px] uppercase text-[#4338CA] block">
                02. Typography &amp; Tokens
              </span>
              <p className="font-display text-xl font-bold text-[#111827]">
                Sora Display / Inter Body
              </p>
              <div className="flex flex-wrap gap-2">
                {[
                  { hex: '#080D1C', label: 'Nexus' },
                  { hex: '#4338CA', label: 'Indigo' },
                  { hex: '#22D3EE', label: 'Cyan' },
                  { hex: '#F7F8FC', label: 'Surface' },
                ].map((swatch) => (
                  <div
                    key={swatch.hex}
                    className="flex items-center gap-1.5 rounded-[8px] border border-[#DCE2EF] px-2 py-1 text-[11px]"
                  >
                    <span
                      className="w-3.5 h-3.5 rounded-full border border-black/10"
                      style={{ backgroundColor: swatch.hex }}
                      aria-hidden="true"
                    />
                    <span className="font-tech text-[#526079]">{swatch.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* High-Fidelity Application Interface + Component Library */}
          <div className="lg:col-span-5 rounded-[18px] bg-[#080D1C] text-white border border-white/10 p-6 space-y-4 shadow-xl">
            <div className="flex items-center justify-between">
              <span className="font-tech text-[10px] uppercase text-[#22D3EE]">
                03. High-Fidelity UI &amp; Component Library
              </span>
              <span className="font-tech text-[10px] text-[#34D399]">AA Contrast</span>
            </div>
            <div className="rounded-[12px] bg-[#10182B] border border-white/10 p-4 space-y-3">
              <p className="font-display text-base font-semibold">
                Product Design Workspace
              </p>
              <p className="text-xs text-[#B7C3D9]">
                Reusable button states, accessible tabs, and responsive spacing rules.
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                <span className="px-3 py-1.5 rounded-[8px] bg-[#6366F1] text-white text-xs font-semibold">
                  Primary Action
                </span>
                <span className="px-3 py-1.5 rounded-[8px] bg-[#19243B] border border-white/15 text-[#B7C3D9] text-xs font-semibold">
                  Secondary State
                </span>
                <span className="px-3 py-1.5 rounded-[8px] bg-[#34D399]/15 text-[#34D399] font-tech text-[11px]">
                  Focus Ready
                </span>
              </div>
            </div>
          </div>

          {/* Mobile Application Preview */}
          <div className="lg:col-span-3">
            <MobileMockup title="Mobile UI" theme="light">
              <div className="space-y-2.5">
                <span className="font-tech text-[9px] uppercase text-[#4338CA]">
                  04. Mobile Flow
                </span>
                <p className="font-display text-xs font-bold text-[#111827]">
                  Tap-Target Safe
                </p>
                <div className="h-14 rounded-[8px] bg-[#EEF0FF] border border-[#DCE2EF] p-2 text-[10px] text-[#4338CA]">
                  44px minimum controls &amp; clear reading order
                </div>
                <div className="h-7 rounded-[6px] bg-[#4338CA]" />
              </div>
            </MobileMockup>
          </div>
        </div>

        {/* Six Design Principles */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {DESIGN_PRINCIPLES.map((item, idx) => (
            <div
              key={item.title}
              data-aos="fade-up"
              data-aos-delay={idx * 50}
              className="rounded-[18px] bg-[#F7F8FC] border border-[#DCE2EF] p-6 space-y-2"
            >
              <span className="font-tech text-xs text-[#4338CA]">
                0{idx + 1}
              </span>
              <h3 className="font-display text-lg font-semibold text-[#111827]">
                {item.title}
              </h3>
              <p className="text-sm text-[#526079] leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
