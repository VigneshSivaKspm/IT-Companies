import React, { useEffect, useRef } from 'react';
import { ArrowUpRight, Mail, MapPin, Phone, X } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { BrandLogo } from './BrandLogo';

export function MobileNavigation({ isOpen, onClose, activeSection, onNavigate }) {
  const closeRef = useRef(null);
  const lastFocusRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    lastFocusRef.current = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = setTimeout(() => {
      closeRef.current?.focus();
    }, 30);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
      if (lastFocusRef.current && typeof lastFocusRef.current.focus === 'function') {
        lastFocusRef.current.focus();
      }
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleLinkClick = (e, href) => {
    onNavigate(e, href);
    onClose();
  };

  return (
    <div
      id="mobile-nav-drawer"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation menu"
      className="fixed inset-0 z-50 bg-[#080D1C] text-white flex flex-col justify-between overflow-y-auto bg-tech-grid-dark"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
        <BrandLogo theme="dark" size="mobile" />
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close navigation menu"
          className="min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-[10px] border border-white/15 bg-[#10182B] text-white hover:bg-[#19243B] transition-colors"
        >
          <X className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
        </button>
      </div>

      {/* Primary Links */}
      <div className="px-6 py-8 flex-1 flex flex-col justify-center">
        <p className="text-tech-label text-[#22D3EE] mb-4">Navigation</p>
        <ul className="space-y-2 list-none m-0 p-0">
          {BRAND_CONFIG.navigationLinks.map((link, index) => {
            const isActive = activeSection === link.id;
            return (
              <li key={link.id}>
                <a
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className={`flex items-center justify-between py-3 px-3 rounded-[12px] font-display text-2xl font-semibold transition-colors min-h-[48px] ${
                    isActive
                      ? 'bg-[#6366F1]/20 text-white border border-[#6366F1]/40'
                      : 'text-[#B7C3D9] hover:text-white hover:bg-white/5'
                  }`}
                >
                  <span>{link.label}</span>
                  <span className="font-tech text-xs text-[#6366F1]">0{index + 1}</span>
                </a>
              </li>
            );
          })}
        </ul>

        <div className="mt-8">
          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, '#contact')}
            className="w-full inline-flex items-center justify-center gap-2 rounded-[12px] bg-[#6366F1] hover:bg-[#5558E8] text-white font-semibold text-base px-5 py-3.5 min-h-[48px] transition-colors"
          >
            <span>Start a Project</span>
            <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Demonstration Contact Footer */}
      <div className="px-6 py-6 border-t border-white/10 bg-[#050812]/80 space-y-2.5 text-sm text-[#B7C3D9]">
        <p className="text-tech-label text-[#A78BFA]">Demonstration Contact Info</p>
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
      </div>
    </div>
  );
}
