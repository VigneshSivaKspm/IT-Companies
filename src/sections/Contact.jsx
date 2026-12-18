import React, { useState } from 'react';
import { Clock, Info, Mail, MapPin, Phone } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { CONSULTATION_OPTIONS } from '../data/consultation';
import { BrandLogo } from '../components/BrandLogo';
import { SectionHeading } from '../components/SectionHeading';

export function Contact() {
  const [industry, setIndustry] = useState(CONSULTATION_OPTIONS.industries[0]);
  const [service, setService] = useState(CONSULTATION_OPTIONS.services[0]);
  const [projectType, setProjectType] = useState(CONSULTATION_OPTIONS.projectTypes[0]);
  const [budget, setBudget] = useState(CONSULTATION_OPTIONS.budgets[5]);
  const [timeline, setTimeline] = useState(CONSULTATION_OPTIONS.timelines[0]);
  const [noticeHighlighted, setNoticeHighlighted] = useState(false);

  const handleDemoAction = (e) => {
    e.preventDefault();
    setNoticeHighlighted(true);
  };

  return (
    <section
      id="contact"
      className="bg-[#FFFFFF] text-[#111827] section-padding border-t border-[#DCE2EF]"
    >
      <div className="section-container space-y-12">
        <SectionHeading
          theme="light"
          eyebrow="Consultation Preview"
          title="Let's Build Something Meaningful."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Corporate Placeholder Information + Custom Location Visual */}
          <div className="lg:col-span-5 space-y-6" data-aos="fade-up">
            <div className="rounded-[22px] bg-[#F7F8FC] border border-[#DCE2EF] p-6 sm:p-8 space-y-6">
              <BrandLogo theme="light" size="desktop" showSubtitle />

              <div className="space-y-4 text-sm text-[#526079] pt-2 border-t border-[#DCE2EF]">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#4338CA] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#111827]">Address Placeholder</p>
                    <p>{BRAND_CONFIG.contactPlaceholders.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-[#4338CA] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#111827]">Phone Placeholder</p>
                    <p>{BRAND_CONFIG.contactPlaceholders.phone}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#4338CA] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#111827]">Email Placeholder</p>
                    <p>{BRAND_CONFIG.contactPlaceholders.email}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#4338CA] shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#111827]">Business Hours</p>
                    <p>{BRAND_CONFIG.contactPlaceholders.hours}</p>
                    <p className="text-xs text-[#526079]">
                      {BRAND_CONFIG.contactPlaceholders.sundayNote}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Custom Technology Location Illustration (No Google Maps API) */}
            <div className="rounded-[22px] bg-[#080D1C] text-white border border-white/10 p-6 relative overflow-hidden">
              <div className="absolute inset-0 bg-tech-grid-dark opacity-70 pointer-events-none" aria-hidden="true" />
              <div className="relative z-10 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-tech text-[11px] uppercase text-[#22D3EE]">
                    Location Placeholder Schematic
                  </span>
                  <span className="font-tech text-[10px] px-2 py-0.5 rounded bg-[#19243B] text-[#B7C3D9]">
                    No Live Map API
                  </span>
                </div>
                <div className="h-32 rounded-[14px] bg-[#10182B] border border-[#6366F1]/30 flex items-center justify-center relative">
                  <div className="flex flex-col items-center gap-1.5 text-center px-4">
                    <span className="w-8 h-8 rounded-full bg-[#6366F1]/25 border border-[#6366F1] flex items-center justify-center">
                      <MapPin className="w-4 h-4 text-[#22D3EE]" aria-hidden="true" />
                    </span>
                    <span className="font-display text-xs font-semibold text-white">
                      Technology Business Centre
                    </span>
                    <span className="font-tech text-[10px] text-[#B7C3D9]">
                      Tamil Nadu, India (Illustrative Placeholder)
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Demonstration Project Consultation Interface */}
          <div className="lg:col-span-7" data-aos="fade-up" data-aos-delay="100">
            <form
              onSubmit={handleDemoAction}
              aria-labelledby="demo-consultation-heading"
              className="rounded-[24px] bg-[#F7F8FC] border border-[#DCE2EF] p-6 sm:p-8 lg:p-10 space-y-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#DCE2EF]">
                <div>
                  <span className="text-tech-label text-[#4338CA]">
                    Demonstration Interface
                  </span>
                  <h3
                    id="demo-consultation-heading"
                    className="font-display text-2xl font-bold text-[#111827] mt-1"
                  >
                    Demonstration project consultation
                  </h3>
                </div>
                <span className="font-tech text-[11px] px-3 py-1 rounded-[8px] bg-[#EEF0FF] text-[#4338CA]">
                  Read-Only Personal Fields
                </span>
              </div>

              {/* Prominent Demonstration Notice */}
              <div
                role="status"
                className={`rounded-[14px] p-4 border flex items-start gap-3 transition-colors ${
                  noticeHighlighted
                    ? 'bg-[#4338CA] text-white border-[#4338CA]'
                    : 'bg-[#EEF0FF] text-[#111827] border-[#4338CA]/30'
                }`}
              >
                <Info
                  className={`w-5 h-5 shrink-0 mt-0.5 ${
                    noticeHighlighted ? 'text-[#22D3EE]' : 'text-[#4338CA]'
                  }`}
                  aria-hidden="true"
                />
                <div className="text-sm leading-relaxed">
                  <p className="font-semibold">
                    This is a demonstration website. Project enquiries are not collected or
                    submitted.
                  </p>
                  <p
                    className={`text-xs mt-1 ${
                      noticeHighlighted ? 'text-white/90' : 'text-[#526079]'
                    }`}
                  >
                    Personal and business contact fields remain read-only. You may preview the
                    illustrative service, budget, and timeline categories below.
                  </p>
                </div>
              </div>

              {/* Disabled / Read-Only Personal & Business Inputs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="demo-full-name"
                    className="block text-xs font-semibold text-[#111827] mb-1.5"
                  >
                    Full Name (Read-only demo)
                  </label>
                  <input
                    id="demo-full-name"
                    type="text"
                    readOnly
                    disabled
                    value="Aarav Krishnan (Fictional Placeholder)"
                    className="w-full rounded-[10px] border border-[#DCE2EF] bg-white/70 px-3.5 py-2.5 text-sm text-[#526079] cursor-not-allowed min-h-[44px]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="demo-company-name"
                    className="block text-xs font-semibold text-[#111827] mb-1.5"
                  >
                    Company Name (Read-only demo)
                  </label>
                  <input
                    id="demo-company-name"
                    type="text"
                    readOnly
                    disabled
                    value="Northstar Enterprises Concept"
                    className="w-full rounded-[10px] border border-[#DCE2EF] bg-white/70 px-3.5 py-2.5 text-sm text-[#526079] cursor-not-allowed min-h-[44px]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="demo-email"
                    className="block text-xs font-semibold text-[#111827] mb-1.5"
                  >
                    Business Email (Read-only demo)
                  </label>
                  <input
                    id="demo-email"
                    type="email"
                    readOnly
                    disabled
                    value="contact@example.com"
                    className="w-full rounded-[10px] border border-[#DCE2EF] bg-white/70 px-3.5 py-2.5 text-sm text-[#526079] cursor-not-allowed min-h-[44px]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="demo-mobile"
                    className="block text-xs font-semibold text-[#111827] mb-1.5"
                  >
                    Mobile Number (Read-only demo)
                  </label>
                  <input
                    id="demo-mobile"
                    type="tel"
                    readOnly
                    disabled
                    value="+91 XXXXX XXXXX"
                    className="w-full rounded-[10px] border border-[#DCE2EF] bg-white/70 px-3.5 py-2.5 text-sm text-[#526079] cursor-not-allowed min-h-[44px]"
                  />
                </div>
              </div>

              {/* Non-personal Presentation-Level Category Selectors */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="demo-industry"
                    className="block text-xs font-semibold text-[#111827] mb-1.5"
                  >
                    Industry
                  </label>
                  <select
                    id="demo-industry"
                    value={industry}
                    onChange={(e) => setIndustry(e.target.value)}
                    className="w-full rounded-[10px] border border-[#DCE2EF] bg-white px-3.5 py-2.5 text-sm text-[#111827] min-h-[44px]"
                  >
                    {CONSULTATION_OPTIONS.industries.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="demo-service"
                    className="block text-xs font-semibold text-[#111827] mb-1.5"
                  >
                    Required Technology Service
                  </label>
                  <select
                    id="demo-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full rounded-[10px] border border-[#DCE2EF] bg-white px-3.5 py-2.5 text-sm text-[#111827] min-h-[44px]"
                  >
                    {CONSULTATION_OPTIONS.services.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="demo-project-type"
                    className="block text-xs font-semibold text-[#111827] mb-1.5"
                  >
                    Project Type
                  </label>
                  <select
                    id="demo-project-type"
                    value={projectType}
                    onChange={(e) => setProjectType(e.target.value)}
                    className="w-full rounded-[10px] border border-[#DCE2EF] bg-white px-3.5 py-2.5 text-sm text-[#111827] min-h-[44px]"
                  >
                    {CONSULTATION_OPTIONS.projectTypes.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="demo-budget"
                    className="block text-xs font-semibold text-[#111827] mb-1.5"
                  >
                    Estimated Project Budget (Illustrative)
                  </label>
                  <select
                    id="demo-budget"
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="w-full rounded-[10px] border border-[#DCE2EF] bg-white px-3.5 py-2.5 text-sm text-[#111827] min-h-[44px]"
                  >
                    {CONSULTATION_OPTIONS.budgets.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="demo-timeline"
                  className="block text-xs font-semibold text-[#111827] mb-1.5"
                >
                  Expected Timeline (Illustrative)
                </label>
                <select
                  id="demo-timeline"
                  value={timeline}
                  onChange={(e) => setTimeline(e.target.value)}
                  className="w-full rounded-[10px] border border-[#DCE2EF] bg-white px-3.5 py-2.5 text-sm text-[#111827] min-h-[44px]"
                >
                  {CONSULTATION_OPTIONS.timelines.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="demo-description"
                  className="block text-xs font-semibold text-[#111827] mb-1.5"
                >
                  Project Description (Read-only placeholder)
                </label>
                <textarea
                  id="demo-description"
                  rows={3}
                  readOnly
                  disabled
                  value={`Sample scope preview: Exploring ${service} (${projectType}) for ${industry} with an illustrative budget category of ${budget}.`}
                  className="w-full rounded-[10px] border border-[#DCE2EF] bg-white/70 px-3.5 py-2.5 text-sm text-[#526079] cursor-not-allowed"
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                <p className="text-xs text-[#526079]">
                  Illustrative enquiry categories only — no quotations generated or data stored.
                </p>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center rounded-[10px] bg-[#4338CA] hover:bg-[#3730A3] text-white font-semibold text-sm px-6 py-3 min-h-[46px] transition-colors shrink-0"
                >
                  Discuss Your Project
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
