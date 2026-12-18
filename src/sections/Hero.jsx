import React from 'react';
import {
  ArrowRight,
  Bot,
  Cloud,
  Database,
  FileText,
  Layers,
  ShieldCheck,
  Smartphone,
} from 'lucide-react';
import { Button } from '../components/Button';
import { DigitalNexus } from '../components/DigitalNexus';
import { DashboardPreview } from '../components/DashboardPreview';
import { MobileMockup } from '../components/MobileMockup';
import { CodePreview } from '../components/CodePreview';
import { DemoNotice } from '../components/DemoNotice';

export function Hero() {
  return (
    <section
      id="home"
      className="relative bg-[#080D1C] text-white pt-28 sm:pt-32 lg:pt-36 pb-16 sm:pb-24 overflow-hidden"
    >
      {/* Subtle Digital Grid & Restrained Indigo Illumination */}
      <div className="absolute inset-0 bg-tech-grid-dark opacity-70 pointer-events-none" aria-hidden="true" />
      <div
        className="absolute -top-24 right-[-10%] w-[520px] h-[520px] rounded-full pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(99,102,241,0.22) 0%, rgba(139,92,246,0.08) 45%, transparent 72%)',
        }}
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 left-[-8%] w-[420px] h-[420px] rounded-full pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(34,211,238,0.12) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      {/* Signature Digital Nexus SVG behind ecosystem */}
      <div className="hidden lg:block absolute right-0 top-24 w-[62%] max-w-[920px] opacity-80 pointer-events-none">
        <DigitalNexus variant="hero" />
      </div>

      <div className="relative z-10 section-container">
        {/* Upper-left Editorial Headline + Ecosystem Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-12 items-start">
          {/* Editorial Copy Column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="animate-fade-up inline-flex items-center gap-2.5 px-3 py-1.5 rounded-[8px] bg-[#10182B] border border-[#6366F1]/35">
              <span className="w-2 h-2 rounded-full bg-[#22D3EE]" aria-hidden="true" />
              <span className="font-tech text-[11px] sm:text-xs tracking-[0.08em] text-[#B7C3D9]">
                SOFTWARE ENGINEERING &times; DIGITAL INNOVATION
              </span>
            </div>

            <h1 className="animate-fade-up animate-delay-100 text-hero-display text-white">
              WE BUILD
              <br />
              WHAT COMES
              <br />
              <span className="tech-gradient-text">NEXT.</span>
            </h1>

            <p className="animate-fade-up animate-delay-200 font-display text-lg sm:text-2xl font-semibold text-white/95 leading-snug max-w-xl">
              Digital products. Intelligent systems. Meaningful transformation.
            </p>

            <p className="animate-fade-up animate-delay-200 text-body-lead text-[#B7C3D9] max-w-xl">
              LEO Technologies brings together software engineering, digital product design,
              artificial intelligence and business automation to demonstrate technology solutions
              built around modern business requirements.
            </p>

            <div className="animate-fade-up animate-delay-300 flex flex-wrap items-center gap-3.5 pt-2">
              <Button href="#solutions" variant="primary-dark" icon={ArrowRight}>
                Explore Our Solutions
              </Button>
              <Button href="#work" variant="secondary-dark">
                View Our Work
              </Button>
            </div>

            {/* Compact Capability Line */}
            <div className="animate-fade-up animate-delay-400 pt-4 border-t border-white/10 flex flex-wrap items-center gap-x-3 gap-y-1.5 font-tech text-[11px] sm:text-xs text-[#B7C3D9]">
              <span>Web</span>
              <span className="text-[#6366F1]" aria-hidden="true">&bull;</span>
              <span>Mobile</span>
              <span className="text-[#6366F1]" aria-hidden="true">&bull;</span>
              <span>AI</span>
              <span className="text-[#6366F1]" aria-hidden="true">&bull;</span>
              <span>Enterprise Software</span>
              <span className="text-[#6366F1]" aria-hidden="true">&bull;</span>
              <span>Cloud</span>
              <span className="text-[#6366F1]" aria-hidden="true">&bull;</span>
              <span>Automation</span>
            </div>
          </div>

          {/* Right & Lower Layered 5-Module Digital Product Ecosystem (Desktop/Tablet) */}
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <DemoNotice
                theme="dark"
                text="Digital product concepts — illustrative interfaces."
              />
            </div>

            {/* Dedicated Mobile Composition (< sm) */}
            <div className="sm:hidden space-y-3">
              <div className="rounded-[18px] mockup-frame-dark overflow-hidden">
                <DashboardPreview compact />
              </div>
              <MobileMockup title="LEO Mobile" theme="dark">
                <div className="flex items-center justify-between text-xs">
                  <div>
                    <p className="font-display font-semibold text-white">Activity Feed</p>
                    <p className="text-[11px] text-[#B7C3D9]">Sprint review &bull; Sample UI</p>
                  </div>
                  <span className="font-tech text-[10px] px-2 py-0.5 rounded bg-[#34D399]/20 text-[#34D399]">
                    Active
                  </span>
                </div>
              </MobileMockup>
            </div>

            {/* Tablet & Desktop 5-Module Ecosystem */}
            <div className="hidden sm:grid sm:grid-cols-12 gap-3.5 items-stretch">
              {/* Module 01 — Business Intelligence */}
              <div
                className="sm:col-span-8 rounded-[18px] mockup-frame-dark overflow-hidden"
                data-aos="fade-up"
                data-aos-delay="100"
              >
                <DashboardPreview />
              </div>

              {/* Module 02 — Mobile Application */}
              <div
                className="sm:col-span-4 flex flex-col justify-between"
                data-aos="fade-up"
                data-aos-delay="180"
              >
                <MobileMockup title="LEO Mobile" theme="dark" className="h-full">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="font-tech text-[9px] uppercase text-[#22D3EE]">
                        Module 02
                      </span>
                      <Smartphone className="w-3.5 h-3.5 text-[#A78BFA]" aria-hidden="true" />
                    </div>
                    <p className="font-display text-xs font-semibold text-white">
                      Mobile Activity
                    </p>
                    {[
                      { label: 'Order #204', state: 'Verified' },
                      { label: 'Design Review', state: 'Scheduled' },
                      { label: 'Sync Queue', state: 'Ready' },
                    ].map((row) => (
                      <div
                        key={row.label}
                        className="rounded-[8px] bg-[#080D1C]/80 border border-white/10 px-2.5 py-2 flex items-center justify-between text-[10px]"
                      >
                        <span className="text-[#B7C3D9]">{row.label}</span>
                        <span className="text-[#34D399] font-tech">{row.state}</span>
                      </div>
                    ))}
                  </div>
                </MobileMockup>
              </div>

              {/* Module 03 — Artificial Intelligence Workflow */}
              <div
                className="sm:col-span-7 rounded-[16px] surface-dark-panel p-4 space-y-3"
                data-aos="fade-up"
                data-aos-delay="220"
              >
                <div className="flex items-center justify-between">
                  <span className="font-tech text-[10px] uppercase tracking-wider text-[#22D3EE]">
                    Module 03 — AI Workflow
                  </span>
                  <Bot className="w-4 h-4 text-[#A78BFA]" aria-hidden="true" />
                </div>
                <div className="grid grid-cols-4 gap-1.5 text-center">
                  {[
                    { icon: FileText, label: 'Document' },
                    { icon: Bot, label: 'AI Parse' },
                    { icon: ShieldCheck, label: 'Human Check' },
                    { icon: Layers, label: 'Output' },
                  ].map(({ icon: Icon, label }) => (
                    <div
                      key={label}
                      className="rounded-[10px] bg-[#080D1C] border border-white/10 p-2 flex flex-col items-center gap-1"
                    >
                      <Icon className="w-3.5 h-3.5 text-[#6366F1]" aria-hidden="true" />
                      <span className="font-tech text-[9px] text-[#B7C3D9]">{label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Module 04 — Software Engineering Code */}
              <div
                className="sm:col-span-5"
                data-aos="fade-up"
                data-aos-delay="280"
              >
                <CodePreview className="h-full" />
              </div>

              {/* Module 05 — Cloud Architecture */}
              <div
                className="sm:col-span-12 rounded-[16px] bg-[#10182B]/90 border border-[#6366F1]/25 px-4 py-3.5 flex flex-wrap items-center justify-between gap-3"
                data-aos="fade-up"
                data-aos-delay="320"
              >
                <div className="flex items-center gap-2.5">
                  <Cloud className="w-4 h-4 text-[#22D3EE]" aria-hidden="true" />
                  <span className="font-tech text-[11px] uppercase tracking-wider text-white">
                    Module 05 — Cloud Architecture
                  </span>
                </div>
                <div className="flex flex-wrap items-center gap-2 font-tech text-[10px] text-[#B7C3D9]">
                  <span className="px-2 py-1 rounded bg-[#080D1C] border border-white/10">
                    App Layer
                  </span>
                  <span className="text-[#6366F1]" aria-hidden="true">&rarr;</span>
                  <span className="px-2 py-1 rounded bg-[#080D1C] border border-white/10">
                    Cloud Delivery
                  </span>
                  <span className="text-[#6366F1]" aria-hidden="true">&rarr;</span>
                  <span className="inline-flex items-center gap-1 px-2 py-1 rounded bg-[#080D1C] border border-white/10">
                    <Database className="w-3 h-3 text-[#34D399]" aria-hidden="true" />
                    Data Node
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
