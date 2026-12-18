import React from 'react';

/**
 * Signature Visual Element: The Digital Nexus
 * Lightweight CSS + SVG geometric motif representing interconnected digital systems.
 */
export function DigitalNexus({ variant = 'hero', className = '' }) {
  if (variant === 'banner') {
    return (
      <svg
        viewBox="0 0 1200 420"
        fill="none"
        aria-hidden="true"
        className={`pointer-events-none select-none ${className}`}
      >
        <defs>
          <linearGradient id="nexus-banner-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#6366F1" stopOpacity="0.45" />
            <stop offset="55%" stopColor="#A78BFA" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#22D3EE" stopOpacity="0.45" />
          </linearGradient>
        </defs>
        <path
          d="M 40 340 L 260 220 L 520 260 L 780 120 L 1140 160"
          stroke="url(#nexus-banner-grad)"
          strokeWidth="1.5"
          className="nexus-path-draw"
        />
        <path
          d="M 140 80 L 260 220 L 420 110 L 780 120 L 960 320"
          stroke="url(#nexus-banner-grad)"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
        {[
          [260, 220, '#6366F1'],
          [520, 260, '#A78BFA'],
          [780, 120, '#22D3EE'],
          [420, 110, '#6366F1'],
          [960, 320, '#A78BFA'],
        ].map(([cx, cy, color], idx) => (
          <g key={idx}>
            <circle cx={cx} cy={cy} r="10" fill={color} fillOpacity="0.14" />
            <circle cx={cx} cy={cy} r="3.5" fill={color} className="nexus-node-pulse" />
          </g>
        ))}
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 920 620"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <defs>
        <linearGradient id="nexus-line-1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#6366F1" stopOpacity="0.65" />
          <stop offset="55%" stopColor="#8B5CF6" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#22D3EE" stopOpacity="0.65" />
        </linearGradient>
      </defs>
      {/* Primary geometric pathways */}
      <path
        d="M 90 160 L 290 160 L 380 250 L 630 250 L 740 140"
        stroke="url(#nexus-line-1)"
        strokeWidth="1.5"
        className="nexus-path-draw"
      />
      <path
        d="M 180 420 L 380 250 L 490 420 L 740 420 L 830 310"
        stroke="url(#nexus-line-1)"
        strokeWidth="1.25"
        strokeDasharray="5 5"
      />
      <path
        d="M 290 160 L 290 500 L 580 500"
        stroke="#6366F1"
        strokeOpacity="0.28"
        strokeWidth="1"
      />
      {/* Subtle modular frame outlines */}
      <rect
        x="356"
        y="226"
        width="48"
        height="48"
        rx="10"
        stroke="#6366F1"
        strokeOpacity="0.32"
        strokeWidth="1"
      />
      {/* Illuminated nodes */}
      {[
        [290, 160, '#6366F1'],
        [380, 250, '#22D3EE'],
        [630, 250, '#A78BFA'],
        [740, 140, '#22D3EE'],
        [490, 420, '#6366F1'],
        [180, 420, '#A78BFA'],
      ].map(([cx, cy, color], idx) => (
        <g key={idx}>
          <circle cx={cx} cy={cy} r="12" fill={color} fillOpacity="0.14" />
          <circle cx={cx} cy={cy} r="4" fill={color} className="nexus-node-pulse" />
        </g>
      ))}
    </svg>
  );
}
