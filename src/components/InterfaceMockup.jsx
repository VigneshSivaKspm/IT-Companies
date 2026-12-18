import React from 'react';
import { BrowserMockup } from './BrowserMockup';
import { MobileMockup } from './MobileMockup';
import { DashboardPreview } from './DashboardPreview';
import { AnalyticsPreview } from './AnalyticsPreview';

/**
 * Reusable versatile interface mockup renderer for service & project showcases.
 */
export function InterfaceMockup({ variant = 'business-software', title, meta }) {
  switch (variant) {
    case 'responsive-devices':
      return (
        <div className="space-y-4">
          <BrowserMockup title="leotechnologies.demo/corporate" badge={meta || 'Responsive'} theme="light">
            <div className="p-5 bg-white space-y-4">
              <div className="flex items-center justify-between border-b border-[#DCE2EF] pb-3">
                <div className="flex items-center gap-2">
                  <span className="w-6 h-6 rounded-[6px] bg-[#4338CA]" />
                  <span className="font-display font-bold text-sm text-[#111827]">
                    Corporate Digital Presence
                  </span>
                </div>
                <div className="flex gap-2">
                  <span className="h-2.5 w-10 rounded bg-[#EEF0FF]" />
                  <span className="h-2.5 w-10 rounded bg-[#EEF0FF]" />
                  <span className="h-5 w-16 rounded-[6px] bg-[#4338CA]" />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                <div className="sm:col-span-7 space-y-2.5">
                  <span className="inline-block font-tech text-[10px] uppercase px-2 py-0.5 rounded bg-[#EEF0FF] text-[#4338CA]">
                    Desktop • Tablet • Mobile
                  </span>
                  <p className="font-display font-bold text-lg text-[#111827] leading-snug">
                    Structured Storytelling &amp; Accessible Navigation
                  </p>
                  <p className="text-xs text-[#526079]">
                    Adaptive grid layouts calibrated across 320px to 1536px+ viewports.
                  </p>
                </div>
                <div className="sm:col-span-5">
                  <MobileMockup title="Mobile View" theme="light">
                    <div className="space-y-2">
                      <div className="h-2.5 w-16 rounded bg-[#4338CA]" />
                      <div className="h-2 w-full rounded bg-[#DCE2EF]" />
                      <div className="h-12 rounded-[8px] bg-[#EEF0FF] border border-[#DCE2EF]" />
                      <div className="h-6 rounded-[6px] bg-[#4338CA]" />
                    </div>
                  </MobileMockup>
                </div>
              </div>
            </div>
          </BrowserMockup>
        </div>
      );

    case 'mobile-trio':
      return (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-center">
          {[
            { title: 'Explore', tag: 'Discovery UI', items: ['Service Directory', 'Smart Filters'] },
            { title: 'Booking', tag: 'Active Screen', items: ['Slot Selection', 'Confirmation View'] },
            { title: 'Activity', tag: 'Status Feed', items: ['Order Timeline', 'Support Shortcut'] },
          ].map((screen, i) => (
            <MobileMockup
              key={screen.title}
              title={screen.title}
              theme={i === 1 ? 'dark' : 'light'}
              className={i === 1 ? 'sm:-translate-y-2' : ''}
            >
              <div className="space-y-2.5">
                <span className="inline-block font-tech text-[9px] uppercase px-2 py-0.5 rounded bg-[#6366F1]/20 text-[#6366F1]">
                  {screen.tag}
                </span>
                <p className="font-display font-semibold text-xs">{screen.title} Flow</p>
                {screen.items.map((item) => (
                  <div
                    key={item}
                    className={`rounded-[8px] p-2 text-[11px] border ${
                      i === 1
                        ? 'bg-[#19243B] border-white/10 text-[#B7C3D9]'
                        : 'bg-white border-[#DCE2EF] text-[#526079]'
                    }`}
                  >
                    {item}
                  </div>
                ))}
              </div>
            </MobileMockup>
          ))}
        </div>
      );

    case 'ai-pipeline':
      return (
        <BrowserMockup title="intelligence.pipeline.concept" badge="Human-in-the-Loop" theme="dark">
          <div className="p-5 space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {[
                { step: '01', label: 'Document Input', sub: 'Sample PDF / Text' },
                { step: '02', label: 'AI Processing', sub: 'Field Extraction' },
                { step: '03', label: 'Human Review', sub: 'Mandatory Check' },
                { step: '04', label: 'Structured Output', sub: 'Verified Record' },
              ].map((node) => (
                <div
                  key={node.step}
                  className="rounded-[12px] bg-[#19243B] border border-white/12 p-3 space-y-1"
                >
                  <span className="font-tech text-[10px] text-[#22D3EE]">STEP {node.step}</span>
                  <p className="font-display text-xs font-semibold text-white">{node.label}</p>
                  <p className="text-[11px] text-[#B7C3D9]">{node.sub}</p>
                </div>
              ))}
            </div>
            <div className="rounded-[10px] bg-[#080D1C] border border-[#34D399]/30 p-3 flex items-center justify-between text-xs">
              <span className="text-[#B7C3D9]">Illustrative flow — no live model connected</span>
              <span className="font-tech text-[10px] text-[#34D399]">Supervised Stage</span>
            </div>
          </div>
        </BrowserMockup>
      );

    case 'automation-flow':
      return (
        <BrowserMockup title="workflow.automation.concept" badge="Process Diagram" theme="dark">
          <div className="p-5 space-y-3">
            {[
              { stage: 'Trigger', desc: 'Enquiry or internal form submitted', status: 'Logged' },
              { stage: 'Classify & Route', desc: 'Assigned to matching business department', status: 'Routed' },
              { stage: 'Approval Gate', desc: 'Manager reviews & confirms next action', status: 'Human Sign-Off' },
              { stage: 'Reporting Sync', desc: 'Updated in operational summary board', status: 'Recorded' },
            ].map((row, idx) => (
              <div
                key={row.stage}
                className="flex items-center justify-between gap-3 rounded-[10px] bg-[#19243B]/90 border border-white/10 px-3.5 py-2.5"
              >
                <div className="flex items-center gap-3">
                  <span className="font-tech text-xs text-[#A78BFA]">0{idx + 1}</span>
                  <div>
                    <p className="font-display text-xs font-semibold text-white">{row.stage}</p>
                    <p className="text-[11px] text-[#B7C3D9]">{row.desc}</p>
                  </div>
                </div>
                <span className="font-tech text-[10px] px-2 py-0.5 rounded bg-[#6366F1]/25 text-[#22D3EE] shrink-0">
                  {row.status}
                </span>
              </div>
            ))}
          </div>
        </BrowserMockup>
      );

    case 'cloud-layers':
      return (
        <BrowserMockup title="cloud.topology.concept" badge="Architecture" theme="dark">
          <div className="p-5 space-y-2.5">
            {[
              { layer: 'Application Delivery', detail: 'Edge CDN • Static Assets • Preview Environments', color: '#22D3EE' },
              { layer: 'Container & Runtime', detail: 'Reproducible builds • Environment separation', color: '#6366F1' },
              { layer: 'CI/CD Verification', detail: 'Linting • Automated test gates • Release tags', color: '#A78BFA' },
              { layer: 'Monitoring & Logs', detail: 'Health telemetry • Error diagnostics concepts', color: '#34D399' },
            ].map((item) => (
              <div
                key={item.layer}
                className="rounded-[10px] bg-[#19243B]/80 border border-white/10 px-4 py-3 flex items-center justify-between gap-3"
              >
                <div>
                  <p className="font-display text-xs font-semibold text-white">{item.layer}</p>
                  <p className="text-[11px] text-[#B7C3D9]">{item.detail}</p>
                </div>
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ backgroundColor: item.color }}
                  aria-hidden="true"
                />
              </div>
            ))}
          </div>
        </BrowserMockup>
      );

    case 'design-system':
      return (
        <BrowserMockup title="design.tokens.canvas" badge="UI/UX System" theme="light">
          <div className="p-5 bg-[#F7F8FC] space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-[12px] bg-white border border-[#DCE2EF] p-3">
                <p className="font-tech text-[10px] text-[#4338CA] uppercase mb-2">Wireframe</p>
                <div className="space-y-2">
                  <div className="h-3 w-2/3 rounded bg-[#DCE2EF]" />
                  <div className="h-10 rounded border border-dashed border-[#94A3B8]" />
                  <div className="h-3 w-1/2 rounded bg-[#DCE2EF]" />
                </div>
              </div>
              <div className="rounded-[12px] bg-white border border-[#DCE2EF] p-3">
                <p className="font-tech text-[10px] text-[#4338CA] uppercase mb-2">Final UI</p>
                <div className="space-y-2">
                  <div className="h-3 w-2/3 rounded bg-[#111827]" />
                  <div className="h-10 rounded bg-[#EEF0FF] border border-[#6366F1]/30" />
                  <div className="h-4 w-1/2 rounded bg-[#4338CA]" />
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between rounded-[10px] bg-white border border-[#DCE2EF] px-3.5 py-2.5">
              <span className="font-display text-xs font-semibold text-[#111827]">
                Tokens: Sora • Inter • 8px Grid
              </span>
              <div className="flex gap-1.5" aria-hidden="true">
                {['#080D1C', '#4338CA', '#6366F1', '#22D3EE'].map((c) => (
                  <span key={c} className="w-4 h-4 rounded-full border border-black/10" style={{ backgroundColor: c }} />
                ))}
              </div>
            </div>
          </div>
        </BrowserMockup>
      );

    case 'ecommerce-store':
      return (
        <BrowserMockup title="storefront.concept" badge="Demo Store" theme="light">
          <div className="p-5 bg-white space-y-4">
            <div className="grid grid-cols-3 gap-2.5">
              {[
                { name: 'Studio Desk Lamp', price: '₹3,400' },
                { name: 'Ergonomic Stand', price: '₹2,850' },
                { name: 'Minimalist Hub', price: '₹4,100' },
              ].map((prod) => (
                <div key={prod.name} className="rounded-[10px] bg-[#F7F8FC] border border-[#DCE2EF] p-2.5">
                  <div className="h-14 rounded-[6px] bg-[#EEF0FF] mb-2" />
                  <p className="font-display text-[11px] font-semibold text-[#111827] truncate">{prod.name}</p>
                  <p className="font-tech text-[10px] text-[#4338CA]">{prod.price} (Demo)</p>
                </div>
              ))}
            </div>
            <div className="rounded-[10px] bg-[#F7F8FC] border border-[#DCE2EF] px-3 py-2 flex items-center justify-between text-xs text-[#526079]">
              <span>Static Order Preview: #ORD-DEMO-109</span>
              <span className="font-tech text-[10px] text-[#4338CA]">Dispatched (Sample)</span>
            </div>
          </div>
        </BrowserMockup>
      );

    case 'analytics-board':
      return (
        <BrowserMockup title="analytics.insights.concept" badge="Sample Dataset" theme="dark">
          <div className="p-4 space-y-3">
            <AnalyticsPreview title="Monthly Operational Activity (Fictional)" theme="dark" />
          </div>
        </BrowserMockup>
      );

    case 'brand-campaign':
      return (
        <BrowserMockup title="brand.campaign.studio" badge="Digital Growth" theme="light">
          <div className="p-5 bg-[#F7F8FC] space-y-3">
            <div className="rounded-[12px] bg-[#080D1C] text-white p-4 flex items-center justify-between">
              <div>
                <p className="font-tech text-[10px] text-[#22D3EE]">CAMPAIGN CREATIVE</p>
                <p className="font-display text-sm font-bold mt-1">Launch Landing System</p>
              </div>
              <span className="px-2.5 py-1 rounded-[6px] bg-[#6366F1] font-tech text-[10px]">
                SEO + UI
              </span>
            </div>
            <AnalyticsPreview title="Illustrative Engagement Metrics" bars={[36, 52, 64, 71, 85, 90]} theme="light" />
          </div>
        </BrowserMockup>
      );

    case 'maintenance-console':
      return (
        <BrowserMockup title="lifecycle.maintenance.log" badge="Support Concept" theme="dark">
          <div className="p-4 space-y-2.5">
            {[
              { tag: 'DEPS', msg: 'Framework & security patch review', state: 'Scheduled' },
              { tag: 'PERF', msg: 'Image compression & bundle audit', state: 'Verified' },
              { tag: 'DOCS', msg: 'Component handover notes updated', state: 'Current' },
            ].map((item) => (
              <div
                key={item.tag}
                className="flex items-center justify-between rounded-[10px] bg-[#19243B] border border-white/10 px-3.5 py-2.5 text-xs"
              >
                <div className="flex items-center gap-2.5">
                  <span className="font-tech text-[10px] px-1.5 py-0.5 rounded bg-[#6366F1]/25 text-[#A78BFA]">
                    {item.tag}
                  </span>
                  <span className="text-white">{item.msg}</span>
                </div>
                <span className="font-tech text-[10px] text-[#34D399]">{item.state}</span>
              </div>
            ))}
          </div>
        </BrowserMockup>
      );

    case 'qa-suite':
      return (
        <BrowserMockup title="quality.verification.matrix" badge="Demo QA Data" theme="dark">
          <div className="p-4 space-y-2.5">
            {[
              { check: 'Responsive Layout (320px–1920px)', result: 'Sample Pass' },
              { check: 'Keyboard Navigation & Focus Ring', result: 'Sample Pass' },
              { check: 'Form Validation & Boundary States', result: 'Sample Pass' },
              { check: 'Regression Flow Checklist', result: 'Demo Ready' },
            ].map((row) => (
              <div
                key={row.check}
                className="flex items-center justify-between rounded-[10px] bg-[#19243B] border border-white/10 px-3.5 py-2.5 text-xs"
              >
                <span className="text-[#B7C3D9]">{row.check}</span>
                <span className="font-tech text-[10px] text-[#34D399]">{row.result}</span>
              </div>
            ))}
          </div>
        </BrowserMockup>
      );

    case 'business-software':
    default:
      return (
        <BrowserMockup title={title || 'enterprise.workspace.demo'} badge="Fictional Data" theme="dark">
          <DashboardPreview />
        </BrowserMockup>
      );
  }
}
