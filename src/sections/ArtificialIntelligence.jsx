import React from 'react';
import { ArrowRight, Bot, CheckCircle2, FileSearch, Headphones, Workflow } from 'lucide-react';
import { AI_FEATURES } from '../data/aiScenarios';
import { SectionHeading } from '../components/SectionHeading';
import { DigitalNexus } from '../components/DigitalNexus';
import { AIWorkflowPreview } from '../components/AIWorkflowPreview';

export function ArtificialIntelligence() {
  const [knowledge, docProc, support, workflow] = AI_FEATURES;

  return (
    <section
      id="intelligence"
      className="relative bg-[#080D1C] text-white section-padding overflow-hidden"
    >
      <div className="absolute inset-0 bg-tech-grid-dark opacity-60 pointer-events-none" aria-hidden="true" />
      <div className="hidden lg:block absolute -right-24 top-10 w-[720px] opacity-40 pointer-events-none">
        <DigitalNexus variant="hero" />
      </div>

      <div className="relative z-10 section-container space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7">
            <SectionHeading
              theme="dark"
              eyebrow="Artificial Intelligence &amp; Automation"
              title="Intelligence, Built Into the Workflow."
            />
          </div>
          <p
            className="lg:col-span-5 text-body-lead text-[#B7C3D9]"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            Artificial intelligence can assist businesses with information processing, repetitive
            tasks, knowledge discovery and customer communication when appropriately designed,
            evaluated and supervised. LEO Technologies demonstrates how intelligent software concepts
            can complement existing business processes.
          </p>
        </div>

        {/* Four Visually Distinct AI Feature Compositions */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* 01 — AI Knowledge Assistant */}
          <div
            data-aos="fade-up"
            className="lg:col-span-7 rounded-[22px] surface-dark-panel p-6 sm:p-8 flex flex-col justify-between gap-5"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="font-tech text-xs text-[#22D3EE]">
                  {knowledge.number} // KNOWLEDGE RETRIEVAL
                </span>
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-white mt-1">
                  {knowledge.title}
                </h3>
              </div>
              <Bot className="w-6 h-6 text-[#A78BFA] shrink-0" aria-hidden="true" />
            </div>

            <div className="rounded-[14px] bg-[#080D1C] border border-white/10 p-4 space-y-3">
              <p className="font-tech text-[11px] text-[#A78BFA] uppercase">Sample User Question</p>
              <p className="text-sm text-white font-medium">&ldquo;{knowledge.question}&rdquo;</p>
              <div className="border-t border-white/10 pt-3 space-y-2">
                <p className="font-tech text-[11px] text-[#22D3EE] uppercase">Example Response</p>
                <p className="text-sm text-[#B7C3D9] leading-relaxed">{knowledge.response}</p>
              </div>
              <div className="flex flex-wrap gap-2 pt-1">
                {knowledge.references.map((ref) => (
                  <span
                    key={ref}
                    className="font-tech text-[10px] px-2.5 py-1 rounded bg-[#19243B] text-[#B7C3D9] border border-white/10"
                  >
                    Ref: {ref}
                  </span>
                ))}
              </div>
            </div>

            <p className="font-tech text-xs text-[#34D399] flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{knowledge.verificationNote}</span>
            </p>
          </div>

          {/* 02 — Intelligent Document Processing */}
          <div
            data-aos="fade-up"
            data-aos-delay="100"
            className="lg:col-span-5 rounded-[22px] surface-dark-panel p-6 sm:p-8 flex flex-col justify-between gap-5"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="font-tech text-xs text-[#22D3EE]">
                  {docProc.number} // DOCUMENT EXTRACTION
                </span>
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-white mt-1">
                  {docProc.title}
                </h3>
              </div>
              <FileSearch className="w-6 h-6 text-[#22D3EE] shrink-0" aria-hidden="true" />
            </div>

            <div className="space-y-3">
              <div className="rounded-[12px] bg-[#080D1C] border border-white/10 px-4 py-3 flex items-center justify-between">
                <span className="font-tech text-xs text-white truncate">{docProc.documentName}</span>
                <span className="font-tech text-[10px] text-[#A78BFA] shrink-0">Sample Input</span>
              </div>

              <div className="space-y-2">
                {docProc.extractedFields.map((field) => (
                  <div
                    key={field.label}
                    className="flex items-center justify-between gap-2 rounded-[10px] bg-[#19243B]/70 border border-white/10 px-3.5 py-2.5 text-xs"
                  >
                    <span className="text-[#B7C3D9]">{field.label}</span>
                    <span className="font-tech text-white font-medium">{field.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* 03 — AI-Assisted Customer Support */}
          <div
            data-aos="fade-up"
            className="lg:col-span-5 rounded-[22px] surface-dark-panel p-6 sm:p-8 flex flex-col justify-between gap-5"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="font-tech text-xs text-[#22D3EE]">
                  {support.number} // GUIDED TRIAGE
                </span>
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-white mt-1">
                  {support.title}
                </h3>
              </div>
              <Headphones className="w-6 h-6 text-[#A78BFA] shrink-0" aria-hidden="true" />
            </div>

            <div className="space-y-3">
              <div className="rounded-[12px] bg-[#080D1C] border border-white/10 p-3.5 text-xs text-[#B7C3D9]">
                <span className="font-tech text-[10px] text-[#A78BFA] block mb-1">
                  SAMPLE CUSTOMER ENQUIRY
                </span>
                {support.customerQuestion}
              </div>
              <div className="rounded-[12px] bg-[#19243B] border border-[#6366F1]/35 p-3.5 text-xs text-white leading-relaxed">
                <span className="font-tech text-[10px] text-[#22D3EE] block mb-1">
                  ILLUSTRATIVE ASSISTANT RESPONSE
                </span>
                {support.assistantReply}
              </div>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 font-tech text-xs text-[#34D399] hover:underline py-1"
              >
                <span>{support.escalationLabel}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* 04 — Workflow Intelligence */}
          <div
            data-aos="fade-up"
            data-aos-delay="100"
            className="lg:col-span-7 rounded-[22px] surface-dark-panel p-6 sm:p-8 flex flex-col justify-between gap-5"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="font-tech text-xs text-[#22D3EE]">
                  {workflow.number} // PROCESS COORDINATION
                </span>
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-white mt-1">
                  {workflow.title}
                </h3>
              </div>
              <Workflow className="w-6 h-6 text-[#22D3EE] shrink-0" aria-hidden="true" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-5 gap-2.5">
              {workflow.stages.map((stage) => (
                <div
                  key={stage.step}
                  className="rounded-[12px] bg-[#080D1C] border border-white/10 p-3 space-y-1.5"
                >
                  <span className="font-tech text-[10px] text-[#6366F1]">{stage.step}</span>
                  <p className="font-display text-xs font-semibold text-white leading-snug">
                    {stage.label}
                  </p>
                  <p className="text-[11px] text-[#B7C3D9] leading-snug">{stage.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Interactive Predefined AI Scenarios */}
        <AIWorkflowPreview />
      </div>
    </section>
  );
}
