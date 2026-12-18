import React, { useState } from 'react';
import { BRAND_CONFIG } from '../config/brand';

/**
 * Official LEO Technologies brand lockup.
 * Preserves exact logo proportions without cropping, stretching, or recolouring.
 */
export function BrandLogo({
  theme = 'dark',
  size = 'desktop',
  showSubtitle = false,
  className = '',
}) {
  const [imgSrc, setImgSrc] = useState(BRAND_CONFIG.localLogoPath);

  const heightClass =
    size === 'mobile'
      ? 'h-[34px] w-auto'
      : size === 'footer'
        ? 'h-[44px] w-auto'
        : 'h-[44px] w-auto';

  const textColor = theme === 'light' ? 'text-[#111827]' : 'text-[#FFFFFF]';
  const subColor = theme === 'light' ? 'text-[#526079]' : 'text-[#B7C3D9]';

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <img
        src={imgSrc}
        alt={`${BRAND_CONFIG.businessName} official logo`}
        width="44"
        height="44"
        loading="eager"
        decoding="async"
        onError={() => {
          if (imgSrc !== BRAND_CONFIG.officialLogoUrl) {
            setImgSrc(BRAND_CONFIG.officialLogoUrl);
          }
        }}
        className={`${heightClass} shrink-0 object-contain`}
      />
      <div className="flex flex-col leading-none">
        <span
          className={`font-display font-bold tracking-tight whitespace-nowrap ${
            size === 'mobile' ? 'text-[17px]' : 'text-[19px]'
          } ${textColor}`}
        >
          {BRAND_CONFIG.businessName}
        </span>
        {showSubtitle && (
          <span className={`font-tech text-[10px] mt-1 tracking-[0.08em] uppercase ${subColor}`}>
            {BRAND_CONFIG.tagline}
          </span>
        )}
      </div>
    </div>
  );
}
