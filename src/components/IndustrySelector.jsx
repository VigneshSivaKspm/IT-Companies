import React, { useState } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { INDUSTRIES_DATA } from '../data/industries';
import { BrowserMockup } from './BrowserMockup';
import { Button } from './Button';

export function IndustrySelector() {
  const [selectedId, setSelectedId] = useState(INDUSTRIES_DATA[0].id);
  const current =
    INDUSTRIES_DATA.find((ind) => ind.id === selectedId) || INDUSTRIES_DATA[0];

  return (
    <div className="space-y-8">
      {/* Accessible Selector Grid */}
      <div
        role="tablist"
        aria-label="Industries"
        className="flex flex-wrap gap-2"
      >
        {INDUSTRIES_DATA.map((industry) => {
          const isSelected = industry.id === current.id;
          return (
            <button
              key={industry.id}
              type="button"
              role="tab"
              id={`industry-tab-${industry.id}`}
              aria-selected={isSelected}
              aria-controls={`industry-panel-${industry.id}`}
              onClick={() => setSelectedId(industry.id)}
              className={`inline-flex items-center gap-2 rounded-[10px] px-3.5 py-2.5 min-h-[44px] text-sm font-medium transition-all border ${
                isSelected
                  ? 'bg-[#4338CA] text-white border-[#4338CA] shadow-[0_8px_20px_-8px_rgba(67,56,202,0.5)]'
                  : 'bg-white text-[#526079] border-[#DCE2EF] hover:border-[#4338CA]/40 hover:text-[#111827]'
              }`}
            >
              <span
                className={`font-tech text-[11px] ${
                  isSelected ? 'text-[#22D3EE]' : 'text-[#4338CA]'
                }`}
              >
                {industry.code}
              </span>
              <span>{industry.name}</span>
            </button>
          );
        })}
      </div>

      {/* Selected Industry Showcase */}
      <div
        role="tabpanel"
        id={`industry-panel-${current.id}`}
        aria-labelledby={`industry-tab-${current.id}`}
        className="rounded-[24px] bg-white border border-[#DCE2EF] p-6 sm:p-8 lg:p-10 shadow-[0_24px_60px_-28px_rgba(17,24,39,0.12)]"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-5">
            <span className="font-tech text-xs text-[#4338CA] uppercase tracking-wider">
              Industry {current.code} — Illustrative Domain Solutions
            </span>
            <h3 className="text-feature-heading text-[#111827]">{current.title}</h3>
            <p className="text-body-lead text-[#526079]">{current.description}</p>

            <div>
              <p className="text-tech-label text-[#4338CA] mb-3">
                Illustrative Solution Categories
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 list-none m-0 p-0">
                {current.solutions.map((sol) => (
                  <li
                    key={sol}
                    className="flex items-start gap-2 text-sm text-[#111827]"
                  >
                    <CheckCircle2
                      className="w-4 h-4 text-[#4338CA] mt-0.5 shrink-0"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span>{sol}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-2">
              <Button href="#contact" variant="primary-light" icon={ArrowRight}>
                {current.cta}
              </Button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <BrowserMockup
              title={`${current.id}.concept`}
              badge="Industry Concept"
              theme="dark"
            >
              <div className="p-5 sm:p-6 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-display text-sm font-semibold text-white">
                    {current.mockup.header}
                  </p>
                  <span className="font-tech text-[10px] px-2 py-0.5 rounded bg-[#6366F1]/25 text-[#22D3EE]">
                    Static Preview
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  {current.mockup.kpis.map((kpi) => (
                    <div
                      key={kpi.label}
                      className="rounded-[12px] bg-[#080D1C] border border-white/10 p-3.5"
                    >
                      <p className="font-tech text-[10px] uppercase text-[#B7C3D9]">
                        {kpi.label}
                      </p>
                      <p className="font-display text-base font-bold text-white mt-1">
                        {kpi.value}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="space-y-2">
                  {current.mockup.items.map((item, idx) => (
                    <div
                      key={item}
                      className="flex items-center justify-between rounded-[10px] bg-[#19243B] border border-white/10 px-3.5 py-2.5 text-xs text-white"
                    >
                      <span>{item}</span>
                      <span className="font-tech text-[10px] text-[#A78BFA]">
                        Module 0{idx + 1}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </BrowserMockup>
          </div>
        </div>
      </div>
    </div>
  );
}
