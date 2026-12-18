import React from 'react';

/**
 * Editorial section heading with technical eyebrow and accessible contrast.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  theme = 'light',
  align = 'left',
  className = '',
  aos = 'fade-up',
}) {
  const isDark = theme === 'dark';
  const alignCls = align === 'center' ? 'text-center mx-auto' : 'text-left';

  return (
    <div
      className={`max-w-3xl ${alignCls} ${className}`}
      data-aos={aos}
    >
      {eyebrow && (
        <div
          className={`inline-flex items-center gap-2.5 text-tech-label mb-4 ${
            isDark ? 'text-[#22D3EE]' : 'text-[#4338CA]'
          }`}
        >
          <span
            className={`w-5 h-[1.5px] ${isDark ? 'bg-[#6366F1]' : 'bg-[#4338CA]'}`}
            aria-hidden="true"
          />
          <span>{eyebrow}</span>
        </div>
      )}
      <h2
        className={`text-section-heading ${
          isDark ? 'text-[#FFFFFF]' : 'text-[#111827]'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`text-body-lead mt-5 ${
            isDark ? 'text-[#B7C3D9]' : 'text-[#526079]'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
