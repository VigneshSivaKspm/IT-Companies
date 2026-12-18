import React from 'react';
import { DEVELOPMENT_PROCESS } from '../data/developmentProcess';

export function DevelopmentRoadmap() {
  return (
    <div className="relative">
      {/* Vertical spine line on desktop/mobile */}
      <div
        className="hidden md:block absolute left-8 top-6 bottom-6 w-[2px] bg-gradient-to-b from-[#6366F1] via-[#8B5CF6] to-[#22D3EE]/50"
        aria-hidden="true"
      />

      <div className="space-y-6">
        {DEVELOPMENT_PROCESS.map((item, idx) => {
          const isEven = idx % 2 === 1;
          return (
            <div
              key={item.stage}
              data-aos="fade-up"
              data-aos-delay={Math.min(idx * 60, 240)}
              className="relative md:pl-20"
            >
              {/* Stage Marker Node */}
              <div
                className="hidden md:flex absolute left-3 top-6 w-10 h-10 rounded-full items-center justify-center font-tech text-xs font-bold border-2 bg-[#080D1C] border-[#6366F1] text-[#22D3EE] shadow-[0_0_0_6px_rgba(8,13,28,1)]"
                aria-hidden="true"
              >
                {item.stage}
              </div>

              <div
                className={`rounded-[20px] p-6 sm:p-7 border transition-colors ${
                  isEven
                    ? 'bg-[#10182B] border-white/12'
                    : 'bg-[#19243B]/65 border-[#6366F1]/25'
                }`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                  <div className="lg:col-span-7 space-y-2.5">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="md:hidden font-tech text-xs px-2 py-0.5 rounded bg-[#6366F1] text-white">
                        STAGE {item.stage}
                      </span>
                      <span className="font-tech text-[11px] uppercase tracking-wider text-[#22D3EE]">
                        {item.annotation}
                      </span>
                    </div>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                      {item.stage} — {item.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#B7C3D9] leading-relaxed">
                      {item.summary}
                    </p>
                  </div>

                  <div className="lg:col-span-5 rounded-[14px] bg-[#080D1C]/80 border border-white/10 p-4">
                    <p className="font-tech text-[10px] uppercase tracking-wider text-[#A78BFA] mb-2.5">
                      Illustrative Deliverables
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 list-none m-0 p-0">
                      {item.deliverables.map((del) => (
                        <li
                          key={del}
                          className="text-xs text-white bg-[#19243B]/70 border border-white/8 rounded-[8px] px-2.5 py-2"
                        >
                          {del}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
