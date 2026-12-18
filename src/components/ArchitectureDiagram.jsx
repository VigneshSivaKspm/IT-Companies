import React, { useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import { ARCHITECTURE_LAYERS, CROSS_CUTTING_PILLARS } from '../data/architecture';

export function ArchitectureDiagram() {
  const [selectedLayerId, setSelectedLayerId] = useState(ARCHITECTURE_LAYERS[0].id);
  const selected =
    ARCHITECTURE_LAYERS.find((l) => l.id === selectedLayerId) ||
    ARCHITECTURE_LAYERS[0];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Interactive 5-Layer Stack + Cross-Cutting Frame */}
      <div className="lg:col-span-7 rounded-[24px] bg-white border border-[#DCE2EF] p-5 sm:p-7 shadow-[0_20px_50px_-24px_rgba(17,24,39,0.12)]">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
          <span className="text-tech-label text-[#4338CA]">
            Interactive 5-Layer System Stack
          </span>
          <span className="font-tech text-[11px] text-[#526079]">
            Select a layer to inspect
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-stretch">
          {/* 5 Conceptual Layers */}
          <div
            role="tablist"
            aria-label="Software Architecture Layers"
            className="sm:col-span-9 space-y-2.5"
          >
            {ARCHITECTURE_LAYERS.map((layer, index) => {
              const isSelected = layer.id === selected.id;
              return (
                <button
                  key={layer.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`arch-panel-${layer.id}`}
                  onClick={() => setSelectedLayerId(layer.id)}
                  className={`w-full text-left rounded-[14px] p-4 border transition-all duration-200 ${
                    isSelected
                      ? 'bg-[#080D1C] border-[#6366F1] text-white shadow-[0_14px_32px_-16px_rgba(8,13,28,0.6)]'
                      : 'bg-[#F7F8FC] border-[#DCE2EF] text-[#111827] hover:border-[#4338CA]/45 hover:bg-[#EEF0FF]/60'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-3">
                      <span
                        className={`font-tech text-[11px] px-2 py-0.5 rounded ${
                          isSelected
                            ? 'bg-[#6366F1] text-white'
                            : 'bg-[#EEF0FF] text-[#4338CA]'
                        }`}
                      >
                        {layer.code}
                      </span>
                      <span className="font-display text-base font-semibold">
                        {layer.title}
                      </span>
                    </div>
                    <span
                      className={`font-tech text-[10px] ${
                        isSelected ? 'text-[#22D3EE]' : 'text-[#526079]'
                      }`}
                    >
                      {index < 4 ? '↓ Connects Below' : 'Foundation'}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-1.5 mt-2.5">
                    {layer.items.map((item) => (
                      <span
                        key={item}
                        className={`text-xs px-2.5 py-0.5 rounded-[6px] ${
                          isSelected
                            ? 'bg-[#19243B] text-[#B7C3D9]'
                            : 'bg-white border border-[#DCE2EF] text-[#526079]'
                        }`}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Surrounding Cross-Cutting Vertical Bar */}
          <div className="sm:col-span-3 rounded-[14px] bg-[#EEF0FF] border border-[#4338CA]/25 p-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-1.5 font-tech text-[10px] uppercase tracking-wider text-[#4338CA] mb-3">
                <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Cross-Cutting</span>
              </div>
              <ul className="space-y-2 list-none m-0 p-0">
                {CROSS_CUTTING_PILLARS.map((pillar) => (
                  <li
                    key={pillar}
                    className="rounded-[8px] bg-white border border-[#DCE2EF] px-2.5 py-2 text-xs font-medium text-[#111827]"
                  >
                    {pillar}
                  </li>
                ))}
              </ul>
            </div>
            <p className="font-tech text-[10px] text-[#526079] mt-4">
              Applies across Layers 01–05
            </p>
          </div>
        </div>
      </div>

      {/* Selected Layer Detail Panel */}
      <div
        role="tabpanel"
        id={`arch-panel-${selected.id}`}
        className="lg:col-span-5 rounded-[24px] bg-[#080D1C] text-white border border-white/12 p-6 sm:p-8 space-y-6"
      >
        <div>
          <span className="font-tech text-xs text-[#22D3EE] uppercase tracking-wider">
            {selected.code} — Conceptual Specification
          </span>
          <h3 className="text-feature-heading text-white mt-2">{selected.title}</h3>
        </div>

        <p className="text-body-lead text-[#B7C3D9]">{selected.description}</p>

        <div className="rounded-[14px] bg-[#10182B] border border-white/10 p-4 space-y-2.5">
          <p className="font-tech text-[11px] uppercase tracking-wider text-[#A78BFA]">
            Key Architectural Elements
          </p>
          <ul className="space-y-1.5 list-none m-0 p-0 text-sm text-white">
            {selected.items.map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#22D3EE]" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="font-tech text-[11px] uppercase tracking-wider text-[#B7C3D9] mb-2.5">
            Engineering Considerations
          </p>
          <div className="flex flex-wrap gap-2">
            {selected.considerations.map((c) => (
              <span
                key={c}
                className="font-tech text-[11px] px-2.5 py-1 rounded-[6px] bg-[#19243B] border border-white/10 text-[#B7C3D9]"
              >
                {c}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
