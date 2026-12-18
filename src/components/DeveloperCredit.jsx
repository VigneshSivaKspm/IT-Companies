import React from 'react';
import { BRAND_CONFIG } from '../config/brand';

/**
 * Mandatory Legendary One developer attribution component.
 * Renders exact text "Crafted By Legendary One" centred on one line at footer bottom.
 */
export function DeveloperCredit() {
  const { prefix, linkText, url } = BRAND_CONFIG.developerAttribution;

  return (
    <div className="w-full border-t border-white/10 pt-5 pb-2 mt-6">
      <p className="text-center text-[13px] sm:text-[14px] leading-relaxed whitespace-nowrap overflow-hidden text-ellipsis">
        <span className="text-[#B7C3D9] font-medium">{prefix} </span>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="legendary-one-credit-link font-display font-bold tracking-tight"
        >
          {linkText}
        </a>
      </p>
    </div>
  );
}
