import React from 'react';
import { TEAM_MEMBERS } from '../data/team';
import { SectionHeading } from '../components/SectionHeading';
import { DemoNotice } from '../components/DemoNotice';

/**
 * Bespoke geometric illustrative avatar so fictional profiles are never
 * misrepresented as real photographed employees.
 */
function IllustrativeAvatar({ initials, accent }) {
  return (
    <div
      className="w-16 h-16 rounded-[16px] bg-[#080D1C] border border-white/15 flex items-center justify-center relative overflow-hidden shrink-0"
      aria-hidden="true"
    >
      <svg viewBox="0 0 64 64" className="absolute inset-0 w-full h-full opacity-40">
        <circle cx="52" cy="12" r="18" fill={accent} fillOpacity="0.35" />
        <path d="M 0 52 L 64 24" stroke={accent} strokeWidth="1.5" strokeOpacity="0.5" />
      </svg>
      <span className="relative z-10 font-display text-lg font-bold text-white">
        {initials}
      </span>
    </div>
  );
}

export function Team() {
  return (
    <section
      id="team"
      className="bg-[#EEF0FF] text-[#111827] section-padding border-t border-b border-[#DCE2EF]"
    >
      <div className="section-container space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            theme="light"
            eyebrow="Leadership &amp; Engineering Disciplines"
            title="Different Minds. One Digital Vision."
            description="Illustrative technology roles representing architecture, UI/UX design, full-stack development, AI workflows, cloud delivery, and quality engineering."
          />
          <DemoNotice
            theme="light"
            text="Fictional demonstration team profiles."
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {TEAM_MEMBERS.map((member, idx) => (
            <article
              key={member.id}
              data-aos="fade-up"
              data-aos-delay={idx * 60}
              className="rounded-[20px] bg-white border border-[#DCE2EF] p-6 sm:p-7 flex flex-col justify-between gap-5 shadow-[0_14px_34px_-24px_rgba(17,24,39,0.14)]"
            >
              <div className="flex items-start gap-4">
                <IllustrativeAvatar initials={member.initials} accent={member.accent} />
                <div>
                  <span className="font-tech text-[10px] uppercase tracking-wider text-[#4338CA]">
                    {member.discipline}
                  </span>
                  <h3 className="font-display text-xl font-bold text-[#111827] mt-0.5">
                    {member.name}
                  </h3>
                  <p className="text-sm font-medium text-[#4338CA]">{member.role}</p>
                </div>
              </div>

              <p className="text-sm text-[#526079] leading-relaxed border-t border-[#DCE2EF] pt-4">
                {member.focus}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
