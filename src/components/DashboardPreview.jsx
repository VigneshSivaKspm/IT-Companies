import React from 'react';

/**
 * Module 01 / Reusable Business Intelligence preview with fictional metrics.
 */
export function DashboardPreview({ compact = false }) {
  return (
    <div className="p-4 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <div>
          <p className="font-tech text-[10px] uppercase tracking-wider text-[#22D3EE]">
            Business Intelligence (Fictional)
          </p>
          <p className="font-display text-sm font-semibold text-white">
            Operational Overview
          </p>
        </div>
        <span className="font-tech text-[10px] px-2 py-0.5 rounded bg-[#34D399]/15 text-[#34D399] border border-[#34D399]/30">
          Sample State
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {[
          { label: 'Sample Index', value: '₹4.8M' },
          { label: 'Active Cycles', value: '142' },
          { label: 'Fulfilment', value: '94.2%' },
        ].map((metric) => (
          <div
            key={metric.label}
            className="rounded-[10px] bg-[#080D1C]/80 border border-white/10 p-2.5"
          >
            <p className="font-tech text-[9px] text-[#B7C3D9] uppercase truncate">
              {metric.label}
            </p>
            <p className="font-display text-sm font-bold text-white mt-0.5">
              {metric.value}
            </p>
          </div>
        ))}
      </div>

      {!compact && (
        <div className="rounded-[10px] bg-[#080D1C]/70 border border-white/10 p-3">
          <div className="flex items-center justify-between mb-2">
            <span className="font-tech text-[10px] text-[#B7C3D9]">
              Illustrative Revenue Curve
            </span>
            <span className="font-tech text-[10px] text-[#A78BFA]">Q1–Q4 Sample</span>
          </div>
          <svg viewBox="0 0 260 64" className="w-full h-14" aria-hidden="true">
            <defs>
              <linearGradient id="dash-area" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#6366F1" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#6366F1" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M 4 54 L 44 42 L 88 46 L 132 26 L 176 30 L 218 14 L 256 10 L 256 64 L 4 64 Z"
              fill="url(#dash-area)"
            />
            <polyline
              points="4,54 44,42 88,46 132,26 176,30 218,14 256,10"
              fill="none"
              stroke="#22D3EE"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      )}
    </div>
  );
}
