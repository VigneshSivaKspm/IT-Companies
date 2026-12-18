import React, { useState } from 'react';
import { ENTERPRISE_MODULES } from '../data/enterpriseModules';
import { BrowserMockup } from './BrowserMockup';
import { DemoNotice } from './DemoNotice';

export function EnterprisePreview() {
  const [activeId, setActiveId] = useState(ENTERPRISE_MODULES[0].id);
  const current =
    ENTERPRISE_MODULES.find((m) => m.id === activeId) || ENTERPRISE_MODULES[0];

  return (
    <BrowserMockup
      title={`enterprise.leotechnologies.demo/${current.id}`}
      badge="Static Module Preview"
      theme="dark"
    >
      <div className="p-4 sm:p-6 lg:p-8 space-y-6">
        {/* Notice Banner */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-white/10">
          <div>
            <p className="font-tech text-xs text-[#22D3EE] uppercase tracking-wider">
              Module {current.code} — {current.fullTitle}
            </p>
            <h3 className="font-display text-xl sm:text-2xl font-semibold text-white mt-1">
              {current.name} Workspace Preview
            </h3>
          </div>
          <DemoNotice
            theme="dark"
            text="Enterprise software interface concept — fictional data, no connected business systems."
          />
        </div>

        {/* Module Selector Pills */}
        <div
          role="tablist"
          aria-label="Enterprise Software Modules"
          className="flex flex-wrap gap-2"
        >
          {ENTERPRISE_MODULES.map((mod) => {
            const isSelected = mod.id === current.id;
            return (
              <button
                key={mod.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`ent-panel-${mod.id}`}
                onClick={() => setActiveId(mod.id)}
                className={`rounded-[10px] px-3.5 py-2 min-h-[44px] text-xs sm:text-sm font-medium transition-all border ${
                  isSelected
                    ? 'bg-[#6366F1] text-white border-[#6366F1]'
                    : 'bg-[#080D1C] text-[#B7C3D9] border-white/12 hover:border-[#6366F1]/50 hover:text-white'
                }`}
              >
                <span className="font-tech text-[10px] opacity-80 mr-1.5">{mod.code}</span>
                {mod.name}
              </button>
            );
          })}
        </div>

        {/* Module Content */}
        <div
          role="tabpanel"
          id={`ent-panel-${current.id}`}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
        >
          {/* Left Highlights */}
          <div className="lg:col-span-4 rounded-[16px] bg-[#080D1C] border border-white/10 p-5 space-y-4">
            <p className="font-tech text-[11px] uppercase tracking-wider text-[#A78BFA]">
              Module Capabilities
            </p>
            <ul className="space-y-2.5 list-none m-0 p-0 text-sm text-[#B7C3D9]">
              {current.highlights.map((h) => (
                <li key={h} className="flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#22D3EE]" aria-hidden="true" />
                  <span>{h}</span>
                </li>
              ))}
            </ul>
            <div className="pt-3 border-t border-white/10 grid grid-cols-1 gap-2.5">
              {current.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="flex items-center justify-between rounded-[10px] bg-[#19243B]/70 px-3 py-2"
                >
                  <span className="text-xs text-[#B7C3D9]">{metric.label}</span>
                  <span className="font-display text-sm font-bold text-white">
                    {metric.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Static Operational Table */}
          <div className="lg:col-span-8 rounded-[16px] bg-[#080D1C] border border-white/10 overflow-hidden">
            <div className="px-5 py-3.5 border-b border-white/10 flex items-center justify-between">
              <span className="font-tech text-xs text-white">
                Illustrative Records ({current.name})
              </span>
              <span className="font-tech text-[10px] text-[#34D399]">Read-Only Demo View</span>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-white/10 text-[#94A3B8] font-tech text-[11px] uppercase">
                    {current.headers.map((header) => (
                      <th key={header} className="py-3 px-4 font-medium whitespace-nowrap">
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/8">
                  {current.rows.map((row) => (
                    <tr key={row.col1} className="hover:bg-white/[0.02]">
                      <td className="py-3.5 px-4 font-tech text-xs text-[#22D3EE] whitespace-nowrap">
                        {row.col1}
                      </td>
                      <td className="py-3.5 px-4 text-white font-medium">{row.col2}</td>
                      <td className="py-3.5 px-4 text-[#B7C3D9]">{row.col3}</td>
                      <td className="py-3.5 px-4">
                        <span className="inline-block font-tech text-[11px] px-2.5 py-0.5 rounded bg-[#19243B] text-[#A78BFA] border border-white/10 whitespace-nowrap">
                          {row.col4}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </BrowserMockup>
  );
}
