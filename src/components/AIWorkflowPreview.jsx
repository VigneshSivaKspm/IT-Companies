import React, { useState } from 'react';
import { Bot, CheckCircle2, FileText, ShieldAlert, Sparkles } from 'lucide-react';
import { AI_DEMO_SCENARIOS } from '../data/aiScenarios';
import { DemoNotice } from './DemoNotice';

/**
 * Interactive scripted AI demonstration using static predefined local scenarios.
 */
export function AIWorkflowPreview() {
  const [activeId, setActiveId] = useState(AI_DEMO_SCENARIOS[0].id);
  const scenario =
    AI_DEMO_SCENARIOS.find((item) => item.id === activeId) || AI_DEMO_SCENARIOS[0];

  return (
    <div className="rounded-[24px] surface-dark-panel p-6 sm:p-8 lg:p-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <div className="inline-flex items-center gap-2 font-tech text-xs text-[#22D3EE] uppercase tracking-wider mb-1.5">
            <Sparkles className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
            <span>Interactive AI Demonstration</span>
          </div>
          <h3 className="font-display text-xl sm:text-2xl font-semibold text-white">
            Explore Predefined Workflow Scenarios
          </h3>
        </div>
        <DemoNotice
          theme="dark"
          text="Scripted AI demonstration — no live AI model is connected."
        />
      </div>

      {/* Scenario Selector Buttons */}
      <div
        role="tablist"
        aria-label="Predefined AI demonstration scenarios"
        className="grid grid-cols-1 md:grid-cols-3 gap-3 mt-6"
      >
        {AI_DEMO_SCENARIOS.map((item, idx) => {
          const isSelected = item.id === scenario.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              aria-controls={`ai-scenario-panel-${item.id}`}
              onClick={() => setActiveId(item.id)}
              className={`text-left rounded-[14px] p-4 border transition-all duration-200 min-h-[56px] ${
                isSelected
                  ? 'bg-[#6366F1]/20 border-[#6366F1] text-white shadow-[0_12px_30px_-14px_rgba(99,102,241,0.7)]'
                  : 'bg-[#080D1C]/70 border-white/10 text-[#B7C3D9] hover:border-white/25 hover:text-white'
              }`}
            >
              <span className="font-tech text-[10px] uppercase tracking-wider text-[#22D3EE] block mb-1">
                Scenario 0{idx + 1}
              </span>
              <span className="font-display text-sm font-semibold block">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Predefined Local Input & Output Panel */}
      <div
        role="tabpanel"
        id={`ai-scenario-panel-${scenario.id}`}
        className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-5"
      >
        {/* Sample Input */}
        <div className="lg:col-span-5 rounded-[16px] bg-[#080D1C] border border-white/10 p-5 flex flex-col justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 font-tech text-[11px] uppercase tracking-wider text-[#A78BFA] mb-3">
              <FileText className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              <span>Predefined Sample Input</span>
            </div>
            <p className="text-sm leading-relaxed text-[#B7C3D9]">
              {scenario.inputPreview}
            </p>
          </div>
          <p className="font-tech text-[11px] text-[#94A3B8] border-t border-white/10 pt-3">
            Static demonstration dataset — no personal data or live uploads accepted.
          </p>
        </div>

        {/* Scripted Output */}
        <div className="lg:col-span-7 rounded-[16px] bg-[#19243B]/65 border border-[#6366F1]/30 p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-tech text-[11px] uppercase tracking-wider text-[#22D3EE]">
              <Bot className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              <span>{scenario.outputTitle}</span>
            </div>
            <span className="font-tech text-[10px] px-2.5 py-0.5 rounded bg-[#080D1C] text-[#B7C3D9] border border-white/10">
              Predetermined Response
            </span>
          </div>

          <ul className="space-y-2.5 list-none m-0 p-0">
            {scenario.bullets.map((line) => (
              <li key={line} className="flex items-start gap-2.5 text-sm text-white">
                <CheckCircle2
                  className="w-4 h-4 text-[#34D399] mt-0.5 shrink-0"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <span>{line}</span>
              </li>
            ))}
          </ul>

          <div className="rounded-[10px] bg-[#080D1C]/80 border border-white/10 px-3.5 py-2.5 flex items-center gap-2.5 text-xs text-[#B7C3D9]">
            <ShieldAlert
              className="w-4 h-4 text-[#A78BFA] shrink-0"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <span>{scenario.confidenceNote}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
