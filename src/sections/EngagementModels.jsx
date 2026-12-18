import React from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { ENGAGEMENT_MODELS } from '../data/engagementModels';
import { SectionHeading } from '../components/SectionHeading';
import { Button } from '../components/Button';

export function EngagementModels() {
  return (
    <section
      id="engagement"
      className="bg-[#F7F8FC] text-[#111827] section-padding border-t border-[#DCE2EF]"
    >
      <div className="section-container space-y-12">
        <SectionHeading
          theme="light"
          eyebrow="Collaboration Structure"
          title="The Right Collaboration for Every Project."
          description="Compare illustrative engagement structures tailored to defined project scopes, ongoing product roadmaps, or early architectural assessment — without rigid pricing tiers or artificial timelines."
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {ENGAGEMENT_MODELS.map((model, idx) => {
            const isHighlighted = idx === 1;
            return (
              <article
                key={model.id}
                data-aos="fade-up"
                data-aos-delay={idx * 80}
                className={`rounded-[22px] p-7 sm:p-8 flex flex-col justify-between border ${
                  isHighlighted
                    ? 'bg-[#080D1C] text-white border-[#6366F1]/50 shadow-[0_24px_60px_-24px_rgba(8,13,28,0.65)]'
                    : 'bg-white text-[#111827] border-[#DCE2EF] shadow-[0_18px_40px_-24px_rgba(17,24,39,0.12)]'
                }`}
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <span
                      className={`font-tech text-xs px-2.5 py-1 rounded-[6px] ${
                        isHighlighted
                          ? 'bg-[#6366F1]/25 text-[#22D3EE]'
                          : 'bg-[#EEF0FF] text-[#4338CA]'
                      }`}
                    >
                      MODEL {model.number}
                    </span>
                  </div>

                  <h3 className="text-supporting-heading text-xl sm:text-2xl">
                    {model.title}
                  </h3>

                  <div
                    className={`rounded-[12px] p-4 border ${
                      isHighlighted
                        ? 'bg-[#10182B] border-white/10'
                        : 'bg-[#F7F8FC] border-[#DCE2EF]'
                    }`}
                  >
                    <p
                      className={`font-tech text-[10px] uppercase tracking-wider mb-1 ${
                        isHighlighted ? 'text-[#A78BFA]' : 'text-[#4338CA]'
                      }`}
                    >
                      Suitable For
                    </p>
                    <p
                      className={`text-sm leading-relaxed ${
                        isHighlighted ? 'text-[#B7C3D9]' : 'text-[#526079]'
                      }`}
                    >
                      {model.suitableFor}
                    </p>
                  </div>

                  <div>
                    <p
                      className={`font-tech text-[10px] uppercase tracking-wider mb-3 ${
                        isHighlighted ? 'text-[#22D3EE]' : 'text-[#4338CA]'
                      }`}
                    >
                      Illustrative Scope
                    </p>
                    <ul className="space-y-2.5 list-none m-0 p-0">
                      {model.scope.map((item) => (
                        <li key={item} className="flex items-center gap-2.5 text-sm">
                          <Check
                            className={`w-4 h-4 shrink-0 ${
                              isHighlighted ? 'text-[#34D399]' : 'text-[#4338CA]'
                            }`}
                            strokeWidth={2}
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div
                  className={`pt-6 mt-7 border-t space-y-4 ${
                    isHighlighted ? 'border-white/10' : 'border-[#DCE2EF]'
                  }`}
                >
                  <p
                    className={`text-xs leading-relaxed ${
                      isHighlighted ? 'text-[#B7C3D9]' : 'text-[#526079]'
                    }`}
                  >
                    {model.comparisonNote}
                  </p>
                  <Button
                    href="#contact"
                    variant={isHighlighted ? 'primary-dark' : 'primary-light'}
                    icon={ArrowRight}
                    className="w-full"
                  >
                    {model.cta}
                  </Button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
