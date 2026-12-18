import React from 'react';
import { Info } from 'lucide-react';

/**
 * Clear labelling component for illustrative / fictional demonstration notices.
 */
export function DemoNotice({ text, theme = 'dark', className = '' }) {
  const isDark = theme === 'dark';

  return (
    <div
      className={`inline-flex items-center gap-2 rounded-[8px] px-3 py-1.5 text-[12px] font-tech tracking-wide border ${
        isDark
          ? 'bg-[#19243B]/80 border-[#6366F1]/30 text-[#B7C3D9]'
          : 'bg-[#EEF0FF] border-[#DCE2EF] text-[#4338CA]'
      } ${className}`}
    >
      <Info className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} aria-hidden="true" />
      <span>{text}</span>
    </div>
  );
}
