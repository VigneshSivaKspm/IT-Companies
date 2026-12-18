import React, { useState } from 'react';
import { GitBranch, Layers } from 'lucide-react';
import { TECHNOLOGY_CATEGORIES } from '../data/technologies';
import { DemoNotice } from './DemoNotice';

export function TechnologyTabs() {
  const [activeId, setActiveId] = useState(TECHNOLOGY_CATEGORIES[0].id);
  const active =
    TECHNOLOGY_CATEGORIES.find((cat) => cat.id === activeId) ||
    TECHNOLOGY_CATEGORIES[0];

  return (
    <div className="space-y-6">
      {/* Category Tabs */}
      <div
        role="tablist"
        aria-label="Engineering Technology Categories"
        className="flex flex-wrap gap-2"
      >
        {TECHNOLOGY_CATEGORIES.map((category) => {
          const isSelected = category.id === active.id;
          return (
            <button
              key={category.id}
              type="button"
              role="tab"
              id={`tech-tab-${category.id}`}
              aria-selected={isSelected}
              aria-controls={`tech-panel-${category.id}`}
              onClick={() => setActiveId(category.id)}
              className={`rounded-[10px] px-4 py-2.5 min-h-[44px] text-sm font-medium transition-all border ${
                isSelected
                  ? 'bg-[#6366F1] text-white border-[#6366F1] shadow-[0_8px_24px_-8px_rgba(99,102,241,0.6)]'
                  : 'bg-[#10182B] text-[#B7C3D9] border-white/10 hover:border-[#6366F1]/50 hover:text-white'
              }`}
            >
              {category.shortLabel}
            </button>
          );
        })}
      </div>

      {/* Ecosystem Map Panel */}
      <div
        role="tabpanel"
        id={`tech-panel-${active.id}`}
        aria-labelledby={`tech-tab-${active.id}`}
        className="rounded-[24px] surface-dark-panel p-6 sm:p-8 lg:p-10"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Purpose & Architecture Context */}
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center gap-2 font-tech text-xs text-[#22D3EE] uppercase tracking-wider">
              <Layers className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              <span>{active.label}</span>
            </div>

            <p className="text-body-lead text-white font-medium">{active.purpose}</p>

            <div className="rounded-[14px] bg-[#080D1C] border border-white/10 p-4 space-y-2.5">
              <p className="font-tech text-[11px] uppercase tracking-wider text-[#A78BFA]">
                Example Application Scenarios
              </p>
              <ul className="space-y-2 list-none m-0 p-0 text-sm text-[#B7C3D9]">
                {active.scenarios.map((scenario) => (
                  <li key={scenario} className="flex items-start gap-2">
                    <span className="text-[#22D3EE] font-tech">•</span>
                    <span>{scenario}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[14px] bg-[#19243B]/60 border border-[#6366F1]/25 p-4">
              <div className="flex items-center gap-2 font-tech text-[11px] uppercase tracking-wider text-[#22D3EE] mb-1.5">
                <GitBranch className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Architecture Relationship</span>
              </div>
              <p className="text-xs leading-relaxed text-[#B7C3D9]">
                {active.relationships}
              </p>
            </div>
          </div>

          {/* Technology Identifiers Map */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="font-tech text-xs uppercase tracking-wider text-[#B7C3D9]">
                Illustrative Capabilities ({active.technologies.length})
              </p>
              <DemoNotice
                theme="dark"
                text="Illustrative company capabilities — no vendor endorsement implied"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {active.technologies.map((tech, idx) => (
                <div
                  key={tech.name}
                  className="rounded-[14px] bg-[#080D1C]/85 border border-white/12 hover:border-[#6366F1]/55 p-4 transition-colors flex items-start justify-between gap-3"
                >
                  <div>
                    <p className="font-display text-base font-semibold text-white">
                      {tech.name}
                    </p>
                    <p className="text-xs text-[#B7C3D9] mt-1">{tech.role}</p>
                  </div>
                  <span className="font-tech text-[10px] text-[#22D3EE] bg-[#19243B] px-2 py-0.5 rounded shrink-0">
                    0{idx + 1}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
