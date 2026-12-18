import React from 'react';

export function AnalyticsPreview({
  title = 'Sample Performance Indicators',
  bars = [42, 68, 54, 82, 74, 92],
  theme = 'dark',
}) {
  const isDark = theme === 'dark';
  const labels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];

  return (
    <div
      className={`rounded-[14px] p-4 border ${
        isDark
          ? 'bg-[#080D1C]/80 border-white/10 text-white'
          : 'bg-[#F7F8FC] border-[#DCE2EF] text-[#111827]'
      }`}
    >
      <div className="flex items-center justify-between mb-3">
        <span className="font-display text-xs font-semibold">{title}</span>
        <span
          className={`font-tech text-[10px] ${
            isDark ? 'text-[#22D3EE]' : 'text-[#4338CA]'
          }`}
        >
          Fictional Data
        </span>
      </div>

      <div className="grid grid-cols-6 gap-2 items-end h-24 pt-2">
        {bars.map((val, idx) => (
          <div key={labels[idx]} className="flex flex-col items-center gap-1.5 h-full justify-end">
            <div className="w-full rounded-t-[5px] bg-[#6366F1]/20 h-full flex items-end overflow-hidden">
              <div
                className="w-full rounded-t-[5px] transition-all duration-300"
                style={{
                  height: `${val}%`,
                  background:
                    idx === bars.length - 1
                      ? 'linear-gradient(180deg, #22D3EE 0%, #6366F1 100%)'
                      : '#6366F1',
                }}
              />
            </div>
            <span
              className={`font-tech text-[9px] ${
                isDark ? 'text-[#B7C3D9]' : 'text-[#526079]'
              }`}
            >
              {labels[idx]}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
