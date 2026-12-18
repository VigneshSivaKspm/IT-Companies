import React from 'react';
import {
  Blocks,
  Cpu,
  Layers,
  Palette,
  Workflow,
} from 'lucide-react';

const PILLARS = [
  {
    icon: Layers,
    title: 'Digital Products',
    subtitle: 'Websites, applications and software',
  },
  {
    icon: Workflow,
    title: 'Intelligent Automation',
    subtitle: 'AI-assisted business workflows',
  },
  {
    icon: Blocks,
    title: 'Enterprise Solutions',
    subtitle: 'Business-focused software concepts',
  },
  {
    icon: Palette,
    title: 'Experience Design',
    subtitle: 'Human-centred digital interfaces',
  },
  {
    icon: Cpu,
    title: 'Technology Engineering',
    subtitle: 'Modern software architecture principles',
  },
];

export function CapabilityStrip() {
  return (
    <section
      aria-label="Core technology capabilities"
      className="bg-[#10182B] text-white border-t border-b border-white/10"
    >
      <div className="section-container py-8 sm:py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 divide-y sm:divide-y-0 lg:divide-x divide-white/10">
          {PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                data-aos="fade-up"
                data-aos-delay={idx * 60}
                className="py-4 sm:py-3 lg:py-1 lg:px-5 first:lg:pl-0 last:lg:pr-0 flex items-start gap-3.5"
              >
                <div className="w-10 h-10 rounded-[10px] bg-[#19243B] border border-[#6366F1]/30 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-[#22D3EE]" strokeWidth={1.75} aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-display text-sm sm:text-[15px] font-semibold text-white">
                    {pillar.title}
                  </h2>
                  <p className="text-xs text-[#B7C3D9] mt-1 leading-relaxed">
                    {pillar.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
