import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Menu } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { BrandLogo } from './BrandLogo';
import { MobileNavigation } from './MobileNavigation';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = BRAND_CONFIG.navigationLinks.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (e, href) => {
    const targetId = href.replace('#', '');
    const targetEl = document.getElementById(targetId);
    if (targetEl) {
      e.preventDefault();
      targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(targetId);
    }
  };

  return (
    <>
      <header
        className={`fixed left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled ? 'top-0 px-0' : 'top-3 sm:top-4 px-3 sm:px-6 lg:px-8'
        }`}
      >
        <nav
          aria-label="Primary navigation"
          className={`mx-auto flex items-center justify-between transition-all duration-300 backdrop-blur-md ${
            isScrolled
              ? 'max-w-full h-[70px] px-4 sm:px-8 lg:px-12 bg-[#080D1C]/92 border-b border-white/12 shadow-[0_12px_36px_-16px_rgba(5,8,18,0.85)]'
              : 'max-w-[1440px] h-[74px] sm:h-[78px] px-4 sm:px-6 lg:px-8 rounded-[16px] bg-[#080D1C]/80 border border-white/14 shadow-[0_18px_40px_-18px_rgba(5,8,18,0.8)]'
          }`}
        >
          {/* Left: Official Logo Lockup */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="shrink-0 rounded-[8px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6366F1]"
            aria-label={`${BRAND_CONFIG.businessName} — back to top`}
          >
            <BrandLogo theme="dark" size="desktop" className="hidden sm:inline-flex" />
            <BrandLogo theme="dark" size="mobile" className="inline-flex sm:hidden" />
          </a>

          {/* Centre: Desktop Links */}
          <ul className="hidden lg:flex items-center gap-7 xl:gap-9 list-none m-0 p-0">
            {BRAND_CONFIG.navigationLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    data-active={isActive}
                    className={`nav-link-underline text-[14px] xl:text-[15px] font-medium transition-colors duration-200 py-1 ${
                      isActive
                        ? 'text-[#FFFFFF]'
                        : 'text-[#B7C3D9] hover:text-[#FFFFFF]'
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right: Primary CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="hidden sm:inline-flex items-center gap-2 rounded-[10px] bg-[#6366F1] hover:bg-[#5558E8] text-white text-[14px] font-semibold px-4 py-2.5 min-h-[44px] transition-all duration-200 shadow-[0_8px_20px_-8px_rgba(99,102,241,0.65)] group"
            >
              <span>Start a Project</span>
              <ArrowUpRight
                className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                strokeWidth={1.75}
                aria-hidden="true"
              />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              className="lg:hidden min-w-[44px] min-h-[44px] inline-flex items-center justify-center rounded-[10px] border border-white/15 bg-[#10182B]/90 text-white hover:bg-[#19243B] transition-colors"
            >
              <Menu className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>
        </nav>
      </header>

      <MobileNavigation
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        activeSection={activeSection}
        onNavigate={handleNavClick}
      />
    </>
  );
}
