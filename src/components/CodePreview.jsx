import React from 'react';

/**
 * Module 04 — Decorative static JavaScript code editor interface.
 */
export function CodePreview({ className = '' }) {
  return (
    <div
      className={`rounded-[14px] bg-[#0B1121] border border-white/12 overflow-hidden shadow-lg ${className}`}
    >
      <div className="flex items-center justify-between gap-2 px-3.5 py-2 bg-[#080D1C] border-b border-white/10">
        <span className="font-tech text-[10.5px] text-[#B7C3D9] truncate">
          workflowRouter.js
        </span>
        <span className="font-tech text-[9.5px] text-[#A78BFA] shrink-0">
          ES6+ Concept
        </span>
      </div>
      <pre className="m-0 p-3.5 font-tech text-[10.5px] leading-[1.65] whitespace-pre-wrap break-words text-[#B7C3D9]">
        <code>
          <span className="text-[#A78BFA]">export function</span>{' '}
          <span className="text-[#22D3EE]">routeTask</span>(task) {'{\n'}
          {'  '}
          <span className="text-[#A78BFA]">const</span> state = task.review
          {'\n    '}? <span className="text-[#34D399]">&apos;human-check&apos;</span>
          {'\n    '}: <span className="text-[#34D399]">&apos;ready&apos;</span>;{'\n'}
          {'  '}
          <span className="text-[#A78BFA]">return</span> {'{'} id: task.id, state {'}'};{'\n'}
          {'}'}
        </code>
      </pre>
    </div>
  );
}
