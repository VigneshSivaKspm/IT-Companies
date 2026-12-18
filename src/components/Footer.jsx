import React, { useState } from 'react';
import { Globe, Mail, MapPin, Phone, Share2, Terminal } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { BrandLogo } from './BrandLogo';
import { DeveloperCredit } from './DeveloperCredit';
import { AccessibleModal } from './AccessibleModal';

export function Footer() {
  const [policyModal, setPolicyModal] = useState(null);

  const scrollTo = (e, id) => {
    const el = document.getElementById(id);
    if (el) {
      e.preventDefault();
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="relative bg-[#050812] text-[#B7C3D9] border-t border-white/10 overflow-hidden">
      <div className="absolute inset-0 bg-tech-grid-dark opacity-45 pointer-events-none" aria-hidden="true" />

      <div className="relative z-10 section-container pt-16 sm:pt-20 pb-8">
        {/* Footer Editorial Brand Statement */}
        <div className="pb-12 sm:pb-16 border-b border-white/10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <p className="text-tech-label text-[#22D3EE] mb-3">
              {BRAND_CONFIG.businessName} — Digital Systems Showcase
            </p>
            <p className="font-display font-bold text-3xl sm:text-5xl lg:text-6xl tracking-tight leading-[1.02] text-white">
              BUILD BETTER.
              <br />
              <span className="text-[#A78BFA]">THINK FORWARD.</span>
            </p>
          </div>
          <p className="max-w-md text-sm text-[#B7C3D9] leading-relaxed">
            {BRAND_CONFIG.tagline} — Exploring modern software engineering, intelligent workflows, and
            human-centred digital product concepts.
          </p>
        </div>

        {/* 5-Column Directory */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 py-12 sm:py-14">
          {/* Column 1: Corporate Identity */}
          <div className="lg:col-span-4 space-y-4">
            <BrandLogo theme="dark" size="footer" showSubtitle />
            <p className="text-sm leading-relaxed text-[#B7C3D9] max-w-sm pt-1">
              Explore modern software engineering, digital product design, artificial intelligence,
              enterprise software and business automation through a professionally designed technology
              demonstration experience.
            </p>
          </div>

          {/* Column 2: Technology Services */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Technology Services
            </h3>
            <ul className="space-y-2.5 text-sm list-none m-0 p-0">
              {[
                'Website Development',
                'Software Development',
                'Mobile Applications',
                'Artificial Intelligence',
                'Business Automation',
                'UI/UX Design',
              ].map((item) => (
                <li key={item}>
                  <a
                    href="#services"
                    onClick={(e) => scrollTo(e, 'services')}
                    className="hover:text-white transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Business Solutions */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Business Solutions
            </h3>
            <ul className="space-y-2.5 text-sm list-none m-0 p-0">
              {[
                { label: 'Enterprise Software', target: 'enterprise' },
                { label: 'E-Commerce', target: 'work' },
                { label: 'Business Intelligence', target: 'work' },
                { label: 'Cloud Technologies', target: 'technology' },
                { label: 'Digital Transformation', target: 'transformation' },
                { label: 'Technical Support', target: 'services' },
              ].map((item) => (
                <li key={item.label}>
                  <a
                    href={`#${item.target}`}
                    onClick={(e) => scrollTo(e, item.target)}
                    className="hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Company */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm list-none m-0 p-0">
              {[
                { label: 'About Us', target: 'about' },
                { label: 'Our Work', target: 'work' },
                { label: 'Technology', target: 'technology' },
                { label: 'Development Process', target: 'process' },
                { label: 'Technology Insights', target: 'insights' },
                { label: 'Contact', target: 'contact' },
              ].map((item) => (
                <li key={item.label}>
                  <a
                    href={`#${item.target}`}
                    onClick={(e) => scrollTo(e, item.target)}
                    className="hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 5: Contact */}
          <div className="lg:col-span-2 space-y-3 text-sm">
            <h3 className="font-display text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Contact
            </h3>
            <div className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#6366F1] mt-0.5 shrink-0" aria-hidden="true" />
              <span>{BRAND_CONFIG.contactPlaceholders.address}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-[#6366F1] shrink-0" aria-hidden="true" />
              <span>{BRAND_CONFIG.contactPlaceholders.phone}</span>
            </div>
            <div className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-[#6366F1] shrink-0" aria-hidden="true" />
              <span>{BRAND_CONFIG.contactPlaceholders.email}</span>
            </div>
            <p className="text-xs text-[#94A3B8] pt-1">
              {BRAND_CONFIG.contactPlaceholders.hours}
              <br />
              {BRAND_CONFIG.contactPlaceholders.sundayNote}
            </p>

            {/* Clearly identified demonstration social placeholders */}
            <div className="pt-2">
              <p className="font-tech text-[10px] uppercase tracking-wider text-[#94A3B8] mb-2">
                Demo Social Placeholders
              </p>
              <div className="flex items-center gap-2">
                {[
                  { label: 'Demonstration Web Link Placeholder', icon: Globe },
                  { label: 'Demonstration Code Link Placeholder', icon: Terminal },
                  { label: 'Demonstration Network Link Placeholder', icon: Share2 },
                ].map(({ label, icon: Icon }) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() => setPolicyModal('social')}
                    aria-label={label}
                    title={`${label} (demonstration only)`}
                    className="min-w-[38px] min-h-[38px] inline-flex items-center justify-center rounded-[8px] bg-[#10182B] border border-white/10 text-[#B7C3D9] hover:text-white hover:border-[#6366F1]/50 transition-colors"
                  >
                    <Icon className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom Notice & Legal Placeholders */}
        <div className="pt-6 border-t border-white/10 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs text-[#94A3B8]">
          <div className="space-y-1.5">
            <p className="text-[#B7C3D9]">
              Copyright &copy; {new Date().getFullYear()} {BRAND_CONFIG.businessName}. All
              demonstration rights reserved.
            </p>
            <p className="max-w-3xl leading-relaxed">{BRAND_CONFIG.demoNotice}</p>
          </div>
          <div className="flex flex-wrap items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={() => setPolicyModal('privacy')}
              className="hover:text-white underline underline-offset-4 py-1"
            >
              Privacy Policy (Demo)
            </button>
            <button
              type="button"
              onClick={() => setPolicyModal('terms')}
              className="hover:text-white underline underline-offset-4 py-1"
            >
              Terms &amp; Conditions (Demo)
            </button>
          </div>
        </div>

        {/* Mandatory Legendary One Developer Attribution at absolute bottom */}
        <DeveloperCredit />
      </div>

      <AccessibleModal
        isOpen={Boolean(policyModal)}
        onClose={() => setPolicyModal(null)}
        eyebrow="Demonstration Notice"
        title={
          policyModal === 'privacy'
            ? 'Privacy Policy Placeholder'
            : policyModal === 'terms'
              ? 'Terms and Conditions Placeholder'
              : 'Social Channel Placeholder'
        }
        maxWidth="max-w-xl"
      >
        <div className="space-y-4 text-sm text-[#526079] leading-relaxed">
          <p>
            <strong className="text-[#111827]">{BRAND_CONFIG.businessName}</strong> is a
            frontend-only demonstration website designed for portfolio and client presentation
            purposes.
          </p>
          <p>
            This site does not collect, store, process, or transmit personal information, user
            enquiries, cookies for tracking, or analytics profiles, and does not link to active
            external corporate social accounts.
          </p>
        </div>
      </AccessibleModal>
    </footer>
  );
}
