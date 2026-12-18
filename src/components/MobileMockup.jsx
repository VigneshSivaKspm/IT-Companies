import React from 'react';

/**
 * Reusable mobile device mockup shell.
 */
export function MobileMockup({
  title = 'LEO App Concept',
  theme = 'dark',
  children,
  className = '',
}) {
  const isDark = theme === 'dark';

  return (
    <div
      className={`rounded-[26px] p-2.5 border ${
        isDark
          ? 'bg-[#080D1C] border-white/15 shadow-[0_24px_48px_-16px_rgba(5,8,18,0.85)]'
          : 'bg-[#FFFFFF] border-[#DCE2EF] shadow-[0_20px_40px_-18px_rgba(17,24,39,0.16)]'
      } ${className}`}
    >
      <div
        className={`rounded-[20px] overflow-hidden border ${
          isDark
            ? 'bg-[#10182B] border-white/10 text-white'
            : 'bg-[#F7F8FC] border-[#DCE2EF] text-[#111827]'
        }`}
      >
        {/* Top Status Notch */}
        <div className="flex items-center justify-between px-4 pt-2.5 pb-2 border-b border-current/10">
          <span className="font-tech text-[10px] opacity-70">09:41</span>
          <span className="w-14 h-1.5 rounded-full bg-current opacity-20" aria-hidden="true" />
          <span className="font-tech text-[10px] opacity-70 truncate max-w-[90px]">{title}</span>
        </div>
        <div className="p-3.5">{children}</div>
      </div>
    </div>
  );
}
