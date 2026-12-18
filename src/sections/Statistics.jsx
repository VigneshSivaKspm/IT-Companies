import React from 'react';
import { STATISTICS_DATA } from '../data/statistics';
import { DemoNotice } from '../components/DemoNotice';

export function Statistics() {
  return (
    <section
      id="statistics"
      className="relative bg-[#080D1C] text-white section-padding overflow-hidden border-t border-white/10"
    >
      <div className="relative z-10 section-container space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="text-tech-label text-[#22D3EE] mb-3">
              Capabilities &amp; Scale Benchmarks
            </p>
            <h2 className="text-section-heading text-white max-w-2xl">
              Illustrative Indicators of Multidisciplinary Scope.
            </h2>
          </div>
          <DemoNotice
            theme="dark"
            text="Fictional business statistics — created for demonstration purposes."
          />
        </div>

        {/* Asymmetric Oversized Numerical Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-white/15">
          {STATISTICS_DATA.map((stat, idx) => (
            <div
              key={stat.id}
              data-aos="fade-up"
              data-aos-delay={idx * 50}
              className="py-8 sm:py-10 sm:px-6 border-b border-white/15 lg:odd:border-r lg:border-white/10 flex flex-col justify-between gap-3"
            >
              <span className="font-tech text-xs text-[#A78BFA]">
                0{idx + 1} // DEMONSTRATION VALUE
              </span>
              <p
                className={`text-stat-value ${
                  idx % 2 === 0 ? 'text-white' : 'text-[#22D3EE]'
                }`}
              >
                {stat.value}
              </p>
              <div>
                <h3 className="font-display text-lg font-semibold text-white">
                  {stat.label}
                </h3>
                <p className="text-xs text-[#B7C3D9] mt-1">{stat.context}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
