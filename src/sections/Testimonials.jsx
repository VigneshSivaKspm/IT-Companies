import React from 'react';
import { Quote } from 'lucide-react';
import { TESTIMONIALS_DATA } from '../data/testimonials';
import { SectionHeading } from '../components/SectionHeading';
import { DemoNotice } from '../components/DemoNotice';

export function Testimonials() {
  const [featured, ...supporting] = TESTIMONIALS_DATA;

  return (
    <section
      id="testimonials"
      className="relative bg-[#10182B] text-white section-padding overflow-hidden"
    >
      <div className="relative z-10 section-container space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            theme="dark"
            eyebrow="Demonstration Perspectives"
            title="Technology Relationships Built Around Understanding."
          />
          <DemoNotice
            theme="dark"
            text="Fictional demonstration testimonials — not verified customer reviews."
          />
        </div>

        {/* Prominent Featured Quotation + 3 Supporting Quotations */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <blockquote
            data-aos="fade-up"
            className="lg:col-span-6 rounded-[24px] bg-[#080D1C] border border-[#6366F1]/40 p-7 sm:p-10 flex flex-col justify-between gap-6 m-0"
          >
            <div className="space-y-5">
              <Quote className="w-8 h-8 text-[#22D3EE]" strokeWidth={1.5} aria-hidden="true" />
              <p className="font-display text-xl sm:text-2xl lg:text-[26px] font-semibold text-white leading-snug">
                &ldquo;{featured.quote}&rdquo;
              </p>
            </div>
            <footer className="pt-5 border-t border-white/10">
              <p className="font-display font-semibold text-white">{featured.author}</p>
              <p className="font-tech text-xs text-[#A78BFA] mt-0.5">{featured.role} (Fictional)</p>
            </footer>
          </blockquote>

          <div className="lg:col-span-6 grid grid-cols-1 gap-4">
            {supporting.map((item, idx) => (
              <blockquote
                key={item.id}
                data-aos="fade-up"
                data-aos-delay={(idx + 1) * 70}
                className="rounded-[18px] bg-[#19243B]/65 border border-white/12 p-6 flex flex-col justify-between gap-4 m-0"
              >
                <p className="text-sm sm:text-base text-[#B7C3D9] leading-relaxed">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <footer className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-display font-semibold text-white">{item.author}</span>
                  <span className="font-tech text-[#22D3EE]">{item.role} (Fictional)</span>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
