import React from 'react';
import { ShieldCheck, CheckCircle2 } from 'lucide-react';
import { QUALITY_PRINCIPLES, SECURITY_PRINCIPLES } from '../data/qualityPrinciples';
import { SectionHeading } from '../components/SectionHeading';

export function QualityAndSecurity() {
  return (
    <section
      id="quality"
      className="relative bg-[#10182B] text-white section-padding overflow-hidden"
    >
      <div className="absolute inset-0 bg-tech-grid-dark opacity-45 pointer-events-none" aria-hidden="true" />

      <div className="relative z-10 section-container space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            theme="dark"
            eyebrow="Assurance &amp; Reliability"
            title="Quality Is Engineered Into Every Decision."
            description="A structured engineering mindset pairs functional verification, accessibility, and maintainability with pragmatic security awareness from day one."
          />
          <div className="rounded-[12px] bg-[#080D1C] border border-white/12 px-4 py-3 text-xs text-[#B7C3D9] max-w-md">
            <span className="font-tech text-[#22D3EE] uppercase block mb-1">
              Transparency Note
            </span>
            Principles represent engineering practices, not formal regulatory certifications or
            claims of immunity from software risks.
          </div>
        </div>

        {/* Dual Technical Assurance Framework */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Quality Engineering Framework */}
          <div
            data-aos="fade-up"
            className="rounded-[24px] bg-[#080D1C] border border-white/12 p-6 sm:p-8 space-y-6"
          >
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <div>
                <span className="font-tech text-xs text-[#22D3EE] uppercase tracking-wider">
                  Framework 01
                </span>
                <h3 className="font-display text-2xl font-bold text-white mt-1">
                  Quality Engineering Principles
                </h3>
              </div>
              <CheckCircle2 className="w-6 h-6 text-[#34D399] shrink-0" aria-hidden="true" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {QUALITY_PRINCIPLES.map((item, idx) => (
                <div
                  key={item.id}
                  className="rounded-[14px] bg-[#10182B] border border-white/10 p-4 space-y-1.5"
                >
                  <span className="font-tech text-[10px] text-[#6366F1]">
                    QE-0{idx + 1}
                  </span>
                  <h4 className="font-display text-sm font-semibold text-white">
                    {item.title}
                  </h4>
                  <p className="text-xs text-[#B7C3D9] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Security Principles Framework */}
          <div
            data-aos="fade-up"
            data-aos-delay="100"
            className="rounded-[24px] bg-[#080D1C] border border-[#6366F1]/30 p-6 sm:p-8 space-y-6"
          >
            <div className="flex items-center justify-between pb-4 border-b border-white/10">
              <div>
                <span className="font-tech text-xs text-[#A78BFA] uppercase tracking-wider">
                  Framework 02
                </span>
                <h3 className="font-display text-2xl font-bold text-white mt-1">
                  Security Principles
                </h3>
              </div>
              <ShieldCheck className="w-6 h-6 text-[#A78BFA] shrink-0" aria-hidden="true" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {SECURITY_PRINCIPLES.map((item, idx) => (
                <div
                  key={item.id}
                  className="rounded-[14px] bg-[#10182B] border border-white/10 p-4 space-y-1.5"
                >
                  <span className="font-tech text-[10px] text-[#22D3EE]">
                    SEC-0{idx + 1}
                  </span>
                  <h4 className="font-display text-sm font-semibold text-white">
                    {item.title}
                  </h4>
                  <p className="text-xs text-[#B7C3D9] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
