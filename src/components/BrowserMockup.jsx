import React from 'react';

/**
 * Reusable browser-chrome shell for original digital product mockups.
 */
export function BrowserMockup({
  title = 'workspace.leotechnologies.demo',
  badge = 'Illustrative Interface',
  theme = 'dark',
  children,
  className = '',
}) {
  const isDark = theme === 'dark';

  return (
    <div
      className={`rounded-[18px] overflow-hidden ${
        isDark ? 'mockup-frame-dark text-white' : 'mockup-frame-light text-[#111827]'
      } ${className}`}
    >
      {/* Browser Top Chrome */}
      <div
        className={`flex items-center justify-between gap-3 px-4 py-2.5 border-b ${
          isDark
            ? 'bg-[#080D1C]/80 border-white/10'
            : 'bg-[#F7F8FC] border-[#DCE2EF]'
        }`}
      >
        <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
          <span className="w-2.5 h-2.5 rounded-full bg-[#64748B]/45" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#64748B]/45" />
          <span className="w-2.5 h-2.5 rounded-full bg-[#64748B]/45" />
        </div>
        <div
          className={`flex-1 max-w-[260px] truncate text-center font-tech text-[11px] px-2.5 py-0.5 rounded-[6px] ${
            isDark
              ? 'bg-[#19243B] text-[#B7C3D9]'
              : 'bg-white border border-[#DCE2EF] text-[#526079]'
          }`}
        >
          {title}
        </div>
        {badge && (
          <span
            className={`hidden sm:inline-block font-tech text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-[6px] shrink-0 ${
              isDark
                ? 'bg-[#6366F1]/20 text-[#A78BFA] border border-[#6366F1]/30'
                : 'bg-[#EEF0FF] text-[#4338CA]'
            }`}
          >
            {badge}
          </span>
        )}
      </div>

      {/* Content */}
      <div>{children}</div>
    </div>
  );
}
