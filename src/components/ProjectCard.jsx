import React from 'react';
import { ArrowUpRight, Layers } from 'lucide-react';
import { BrowserMockup } from './BrowserMockup';
import { MobileMockup } from './MobileMockup';
import { DashboardPreview } from './DashboardPreview';
import { AnalyticsPreview } from './AnalyticsPreview';

function ProjectVisual({ variant, title, isDark }) {
  switch (variant) {
    case 'commerce':
      return (
        <BrowserMockup title="leocommerce.concept" badge="Storefront Concept" theme="light">
          <div className="p-4 sm:p-5 bg-white space-y-4">
            <div className="flex items-center justify-between border-b border-[#DCE2EF] pb-3">
              <span className="font-display text-sm font-bold text-[#111827]">
                LEO Commerce — Seasonal Catalogue
              </span>
              <span className="font-tech text-[10px] px-2 py-0.5 rounded bg-[#EEF0FF] text-[#4338CA]">
                Responsive Store
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2.5">
              {['Modular Desk Set', 'Acoustic Panel', 'Studio Monitor Arm'].map((item, i) => (
                <div
                  key={item}
                  className="rounded-[10px] bg-[#F7F8FC] border border-[#DCE2EF] p-2.5 space-y-1.5"
                >
                  <div
                    className="h-14 rounded-[6px]"
                    style={{
                      background:
                        i === 0
                          ? 'linear-gradient(135deg, #EEF0FF, #DCE2EF)'
                          : i === 1
                            ? 'linear-gradient(135deg, #E0F2FE, #EEF0FF)'
                            : 'linear-gradient(135deg, #F3E8FF, #EEF0FF)',
                    }}
                  />
                  <p className="font-display text-[11px] font-semibold text-[#111827] truncate">
                    {item}
                  </p>
                  <p className="font-tech text-[10px] text-[#4338CA]">Concept Item</p>
                </div>
              ))}
            </div>
          </div>
        </BrowserMockup>
      );

    case 'business-suite':
      return (
        <BrowserMockup title="suite.leotechnologies.demo" badge="Enterprise Concept" theme="dark">
          <DashboardPreview />
        </BrowserMockup>
      );

    case 'mobility':
      return (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-center">
          {[
            { screen: 'Route Search', note: 'Pickup → Terminal 02', state: 'Select Vehicle' },
            { screen: 'Vehicle Tier', note: 'Compact • Sedan • Cargo', state: 'Active Selection' },
            { screen: 'Trip Status', note: 'Illustrative ETA: 14 mins', state: 'En Route (Demo)' },
          ].map((m, idx) => (
            <MobileMockup
              key={m.screen}
              title={m.screen}
              theme={idx === 1 ? 'dark' : 'light'}
            >
              <div className="space-y-2">
                <p className="font-display text-xs font-semibold">{m.screen}</p>
                <p className="text-[11px] opacity-75">{m.note}</p>
                <div className="h-9 rounded-[8px] bg-[#6366F1]/20 border border-[#6366F1]/30 flex items-center justify-center font-tech text-[10px]">
                  {m.state}
                </div>
              </div>
            </MobileMockup>
          ))}
        </div>
      );

    case 'care':
      return (
        <BrowserMockup title="leocare.portal.concept" badge="Non-Clinical UI" theme="dark">
          <div className="p-5 space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-display text-sm font-semibold text-white">
                Service Directory &amp; Appointment Request UI
              </span>
              <span className="font-tech text-[10px] text-[#34D399]">WCAG Focus</span>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              {['General Consultation', 'Diagnostic Desk', 'Physiotherapy Wing', 'Patient Helpdesk'].map(
                (dept) => (
                  <div
                    key={dept}
                    className="rounded-[10px] bg-[#19243B] border border-white/10 p-3 text-xs text-[#B7C3D9]"
                  >
                    {dept}
                  </div>
                )
              )}
            </div>
          </div>
        </BrowserMockup>
      );

    case 'learn':
      return (
        <BrowserMockup title="leolearn.academy.concept" badge="EdTech Concept" theme="light">
          <div className="p-5 bg-white space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-display text-sm font-bold text-[#111827]">
                Structured Course Curriculum
              </span>
              <span className="font-tech text-[10px] text-[#4338CA]">68% Illustrative Progress</span>
            </div>
            <div className="w-full h-2 rounded-full bg-[#EEF0FF] overflow-hidden">
              <div className="w-2/3 h-full rounded-full bg-[#4338CA]" />
            </div>
            <div className="grid grid-cols-2 gap-2.5 pt-1">
              {['Module 01: Foundations', 'Module 02: System Design', 'Module 03: Labs', 'Resource Archive'].map(
                (mod) => (
                  <div
                    key={mod}
                    className="rounded-[8px] bg-[#F7F8FC] border border-[#DCE2EF] p-2.5 text-xs text-[#111827]"
                  >
                    {mod}
                  </div>
                )
              )}
            </div>
          </div>
        </BrowserMockup>
      );

    case 'intelligence':
      return (
        <BrowserMockup title="leointelligence.workflow" badge="Human Review" theme="dark">
          <div className="p-5 space-y-3">
            <div className="grid grid-cols-3 gap-2">
              {['1. Document In', '2. Field Extract', '3. Supervisor Check'].map((s) => (
                <div
                  key={s}
                  className="rounded-[10px] bg-[#19243B] border border-[#6366F1]/30 p-3 text-center font-tech text-[11px] text-white"
                >
                  {s}
                </div>
              ))}
            </div>
            <div className="rounded-[10px] bg-[#080D1C] border border-white/10 p-3 text-xs text-[#B7C3D9]">
              Sample Output: Vendor Reference verified for manual ledger approval.
            </div>
          </div>
        </BrowserMockup>
      );

    case 'operations':
      return (
        <BrowserMockup title="leooperations.board" badge="Workflow Concept" theme="light">
          <div className="p-5 bg-[#F7F8FC] grid grid-cols-3 gap-2.5">
            {[
              { col: 'Planned', items: ['API Spec', 'Mobile Audit'] },
              { col: 'In Progress', items: ['UI System', 'QA Scripts'] },
              { col: 'Reviewed', items: ['Wireframes', 'Brand Lockup'] },
            ].map((lane) => (
              <div key={lane.col} className="rounded-[10px] bg-white border border-[#DCE2EF] p-2.5 space-y-2">
                <p className="font-tech text-[10px] uppercase text-[#4338CA]">{lane.col}</p>
                {lane.items.map((task) => (
                  <div
                    key={task}
                    className="rounded-[6px] bg-[#F7F8FC] border border-[#DCE2EF] px-2 py-1.5 text-[11px] text-[#111827]"
                  >
                    {task}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </BrowserMockup>
      );

    case 'insights':
    default:
      return (
        <BrowserMockup title={title} badge="BI Concept" theme={isDark ? 'dark' : 'light'}>
          <div className="p-4">
            <AnalyticsPreview
              title="Comparative Reporting View (Fictional)"
              bars={[38, 56, 62, 74, 81, 94]}
              theme={isDark ? 'dark' : 'light'}
            />
          </div>
        </BrowserMockup>
      );
  }
}

export function ProjectCard({ project, onOpenDetails }) {
  const isDark = project.surface === 'dark';

  return (
    <article
      data-aos="fade-up"
      className={`rounded-[24px] overflow-hidden border transition-all duration-300 ${
        isDark
          ? 'bg-[#10182B] border-white/12 text-white shadow-[0_24px_60px_-24px_rgba(5,8,18,0.85)]'
          : 'bg-[#FFFFFF] border-[#DCE2EF] text-[#111827] shadow-[0_24px_60px_-28px_rgba(17,24,39,0.14)]'
      }`}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 sm:p-8 lg:p-10 items-center">
        {/* Project Narrative */}
        <div className="lg:col-span-5 space-y-5">
          <div className="flex flex-wrap items-center gap-2.5">
            <span
              className={`font-tech text-xs px-2.5 py-1 rounded-[6px] ${
                isDark
                  ? 'bg-[#6366F1]/25 text-[#22D3EE] border border-[#6366F1]/40'
                  : 'bg-[#EEF0FF] text-[#4338CA]'
              }`}
            >
              CONCEPT {project.number}
            </span>
            <span
              className={`font-tech text-[11px] uppercase tracking-wider ${
                isDark ? 'text-[#A78BFA]' : 'text-[#526079]'
              }`}
            >
              {project.category}
            </span>
          </div>

          <h3 className="text-feature-heading">{project.title}</h3>

          <div className="space-y-3">
            <div>
              <p
                className={`font-tech text-[10px] uppercase tracking-wider mb-1 ${
                  isDark ? 'text-[#22D3EE]' : 'text-[#4338CA]'
                }`}
              >
                Business Challenge
              </p>
              <p className={`text-sm leading-relaxed ${isDark ? 'text-[#B7C3D9]' : 'text-[#526079]'}`}>
                {project.challenge}
              </p>
            </div>
            <div>
              <p
                className={`font-tech text-[10px] uppercase tracking-wider mb-1 ${
                  isDark ? 'text-[#22D3EE]' : 'text-[#4338CA]'
                }`}
              >
                Product Concept
              </p>
              <p className={`text-sm leading-relaxed ${isDark ? 'text-[#B7C3D9]' : 'text-[#526079]'}`}>
                {project.concept}
              </p>
            </div>
          </div>

          {/* Illustrative Stack Pills */}
          <div className="flex flex-wrap gap-1.5">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className={`font-tech text-[11px] px-2.5 py-1 rounded-[6px] border ${
                  isDark
                    ? 'bg-[#080D1C] border-white/10 text-[#B7C3D9]'
                    : 'bg-[#F7F8FC] border-[#DCE2EF] text-[#526079]'
                }`}
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={() => onOpenDetails(project)}
              className={`inline-flex items-center gap-2 rounded-[10px] px-4 py-2.5 min-h-[44px] text-sm font-semibold transition-colors ${
                isDark
                  ? 'bg-[#6366F1] hover:bg-[#5558E8] text-white'
                  : 'bg-[#4338CA] hover:bg-[#3730A3] text-white'
              }`}
            >
              <Layers className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              <span>Inspect Concept Details</span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Custom Product Mockup */}
        <div className="lg:col-span-7">
          <ProjectVisual
            variant={project.mockupVariant}
            title={project.title}
            isDark={isDark}
          />
        </div>
      </div>
    </article>
  );
}
