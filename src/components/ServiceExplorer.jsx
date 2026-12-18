import React, { useState } from 'react';
import { ArrowRight, Check, ChevronDown } from 'lucide-react';
import { SERVICES_DATA } from '../data/services';
import { InterfaceMockup } from './InterfaceMockup';
import { Button } from './Button';

export function ServiceExplorer() {
  const [selectedId, setSelectedId] = useState(SERVICES_DATA[0].id);
  const selectedService =
    SERVICES_DATA.find((service) => service.id === selectedId) || SERVICES_DATA[0];

  return (
    <div>
      {/* Desktop Split Explorer */}
      <div className="hidden lg:grid lg:grid-cols-12 gap-8 items-start">
        {/* Left Vertical Navigation */}
        <div
          role="tablist"
          aria-label="Technology Services"
          aria-orientation="vertical"
          className="lg:col-span-4 space-y-1.5"
        >
          {SERVICES_DATA.map((service) => {
            const isSelected = service.id === selectedService.id;
            return (
              <button
                key={service.id}
                type="button"
                role="tab"
                id={`tab-${service.id}`}
                aria-selected={isSelected}
                aria-controls={`panel-${service.id}`}
                onClick={() => setSelectedId(service.id)}
                className={`w-full flex items-center justify-between gap-3 text-left px-4 py-3 rounded-[12px] transition-all duration-200 border min-h-[48px] ${
                  isSelected
                    ? 'bg-[#FFFFFF] border-[#4338CA]/35 shadow-[0_10px_24px_-14px_rgba(67,56,202,0.35)] text-[#111827]'
                    : 'bg-transparent border-transparent hover:bg-[#FFFFFF]/70 text-[#526079] hover:text-[#111827]'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className={`font-tech text-xs shrink-0 ${
                      isSelected ? 'text-[#4338CA] font-semibold' : 'text-[#526079]'
                    }`}
                  >
                    {service.code}
                  </span>
                  <span className="font-display text-[15px] font-semibold truncate">
                    {service.title}
                  </span>
                </div>
                <ArrowRight
                  className={`w-4 h-4 shrink-0 transition-transform ${
                    isSelected ? 'text-[#4338CA] translate-x-0.5' : 'opacity-0'
                  }`}
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </div>

        {/* Right Showcase Panel */}
        <div
          role="tabpanel"
          id={`panel-${selectedService.id}`}
          aria-labelledby={`tab-${selectedService.id}`}
          className="lg:col-span-8 rounded-[24px] bg-[#FFFFFF] border border-[#DCE2EF] p-8 xl:p-10 shadow-[0_24px_60px_-24px_rgba(17,24,39,0.12)]"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 pb-6 border-b border-[#DCE2EF]">
            <div>
              <span className="font-tech text-xs text-[#4338CA] uppercase tracking-wider">
                Service {selectedService.code} — {selectedService.mockupMeta}
              </span>
              <h3 className="text-feature-heading text-[#111827] mt-1">
                {selectedService.title}
              </h3>
            </div>
            <span className="font-tech text-[11px] px-3 py-1 rounded-[8px] bg-[#EEF0FF] text-[#4338CA]">
              Demonstration Concept
            </span>
          </div>

          <p className="text-body-lead text-[#526079] mt-6">
            {selectedService.description}
          </p>

          {/* Product Mockup */}
          <div className="mt-7">
            <InterfaceMockup
              variant={selectedService.visualType}
              title={selectedService.mockupTitle}
              meta={selectedService.mockupMeta}
            />
          </div>

          {/* Key Capabilities */}
          <div className="mt-8">
            <p className="text-tech-label text-[#4338CA] mb-3">Key Capabilities</p>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 list-none m-0 p-0">
              {selectedService.capabilities.map((cap) => (
                <li
                  key={cap}
                  className="flex items-start gap-2.5 text-sm text-[#111827]"
                >
                  <Check
                    className="w-4 h-4 text-[#4338CA] mt-0.5 shrink-0"
                    strokeWidth={2}
                    aria-hidden="true"
                  />
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 pt-6 border-t border-[#DCE2EF] flex flex-wrap items-center justify-between gap-4">
            <span className="text-xs text-[#526079]">
              Illustrative service overview — customisable per business scope.
            </span>
            <Button href="#contact" variant="primary-light" icon={ArrowRight}>
              {selectedService.cta}
            </Button>
          </div>
        </div>
      </div>

      {/* Mobile / Tablet Accessible Accordion */}
      <div className="lg:hidden space-y-3">
        {SERVICES_DATA.map((service) => {
          const isOpen = service.id === selectedService.id;
          return (
            <div
              key={service.id}
              className="rounded-[16px] bg-[#FFFFFF] border border-[#DCE2EF] overflow-hidden"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`mobile-service-${service.id}`}
                onClick={() => setSelectedId(isOpen ? '' : service.id)}
                className="w-full flex items-center justify-between gap-3 px-4 py-4 text-left min-h-[52px]"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="font-tech text-xs text-[#4338CA] shrink-0">
                    {service.code}
                  </span>
                  <span className="font-display text-base font-semibold text-[#111827] truncate">
                    {service.title}
                  </span>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-[#526079] shrink-0 transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-[#4338CA]' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {isOpen && (
                <div
                  id={`mobile-service-${service.id}`}
                  className="px-4 pb-5 pt-2 border-t border-[#DCE2EF] space-y-5"
                >
                  <p className="text-sm leading-relaxed text-[#526079]">
                    {service.description}
                  </p>
                  <InterfaceMockup
                    variant={service.visualType}
                    title={service.mockupTitle}
                    meta={service.mockupMeta}
                  />
                  <div>
                    <p className="text-tech-label text-[#4338CA] mb-2.5">
                      Key Capabilities
                    </p>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 list-none m-0 p-0">
                      {service.capabilities.map((cap) => (
                        <li
                          key={cap}
                          className="flex items-start gap-2 text-sm text-[#111827]"
                        >
                          <Check
                            className="w-4 h-4 text-[#4338CA] mt-0.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Button
                    href="#contact"
                    variant="primary-light"
                    icon={ArrowRight}
                    className="w-full"
                  >
                    {service.cta}
                  </Button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
