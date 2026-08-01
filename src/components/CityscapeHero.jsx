import React from 'react'

/**
 * Signature visual: a full-bleed civic scene — a municipal building
 * (dome, columns, steps) anchoring the frame, with the city's reported
 * issues drawn in around it: a pulsing pothole marker, a water-logged
 * puddle, a streetlight, a garbage bin. Rendered with film-grain and
 * a vignette so it reads as photographed rather than flat vector.
 * An original illustration (no hotlinked stock photos, which risk
 * licensing issues and dead links on a live deployment).
 */
export default function CityscapeHero({ className = '', children }) {
  return (
    <div className={`relative overflow-hidden bg-civic-gradient ${className}`}>
      {/* film grain */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.05] mix-blend-overlay" preserveAspectRatio="none">
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#grain)" />
      </svg>

      {/* soft grid — "smart city" data feel */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.04]" preserveAspectRatio="none">
        <defs>
          <pattern id="grid" width="46" height="46" patternUnits="userSpaceOnUse">
            <path d="M 46 0 L 0 0 0 46" fill="none" stroke="white" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>

      <svg viewBox="0 0 1600 900" className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMax slice">
        {/* distant skyline either side of the municipal building */}
        <g opacity="0.45">
          <rect x="30" y="500" width="85" height="250" fill="#0E1930" />
          <rect x="130" y="440" width="60" height="310" fill="#0E1930" />
          <rect x="1400" y="470" width="70" height="280" fill="#0E1930" />
          <rect x="1490" y="520" width="85" height="230" fill="#0E1930" />
          {Array.from({ length: 14 }).map((_, i) => (
            <rect
              key={i}
              x={45 + (i % 4) * 70}
              y={530 + Math.floor(i / 4) * 34}
              width="7"
              height="9"
              fill="#FDE7B0"
              opacity="0.3"
            />
          ))}
        </g>

        {/* municipal building — steps, columns, pediment, dome */}
        <g>
          {/* steps */}
          <rect x="600" y="740" width="400" height="14" fill="#1B2C52" />
          <rect x="615" y="726" width="370" height="14" fill="#20335E" />
          <rect x="630" y="712" width="340" height="14" fill="#243A6A" />
          {/* base / plinth */}
          <rect x="640" y="560" width="320" height="152" fill="#1B2C52" />
          {/* columns */}
          {Array.from({ length: 7 }).map((_, i) => (
            <rect key={i} x={655 + i * 44} y="590" width="16" height="122" fill="#2E4A87" />
          ))}
          {/* pediment (triangular top) */}
          <polygon points="620,560 800,470 980,560" fill="#243A6A" />
          {/* dome drum + dome */}
          <rect x="755" y="410" width="90" height="60" fill="#2E4A87" />
          <ellipse cx="800" cy="410" rx="55" ry="42" fill="#2E4A87" />
          <ellipse cx="800" cy="404" rx="55" ry="38" fill="#3A5A9E" />
          {/* dome glow — the golden civic-pride highlight */}
          <ellipse cx="800" cy="404" rx="70" ry="50" fill="#F5A623" opacity="0.16" />
          <circle cx="800" cy="368" r="5" fill="#FDE7B0" />
          {/* lit windows across the facade */}
          {Array.from({ length: 6 }).map((_, i) => (
            <rect key={i} x={670 + i * 44} y="630" width="10" height="14" fill="#FDE7B0" opacity="0.45" />
          ))}
        </g>

        {/* road in the foreground */}
        <polygon points="0,780 1600,780 1600,900 0,900" fill="#0A1224" />
        <polygon points="0,780 1600,780 1600,796 0,796" fill="#141F3C" opacity="0.8" />
        <g stroke="#FDF0D5" strokeWidth="5" strokeDasharray="30 24" opacity="0.15">
          <line x1="0" y1="842" x2="1600" y2="842" />
        </g>

        {/* pothole with pulsing report marker */}
        <ellipse cx="300" cy="825" rx="44" ry="14" fill="#050810" />
        <path d="M270 820 l13 10 M300 814 l7 16 M330 823 l-10 7" stroke="#233150" strokeWidth="2.5" fill="none" />
        <circle cx="300" cy="825" r="20" fill="none" stroke="#F5A623" strokeWidth="2" opacity="0.85">
          <animate attributeName="r" values="16;30;16" dur="2.4s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.85;0;0.85" dur="2.4s" repeatCount="indefinite" />
        </circle>
        <circle cx="300" cy="825" r="6" fill="#F5A623" />

        {/* water-logged puddle */}
        <ellipse cx="1250" cy="845" rx="58" ry="17" fill="#2A4A5E" opacity="0.6" />
        <ellipse cx="1250" cy="843" rx="38" ry="8" fill="#6FB8C9" opacity="0.25" />
        <circle cx="1250" cy="845" r="24" fill="none" stroke="#6FB8C9" strokeWidth="2" opacity="0.45">
          <animate attributeName="r" values="18;40;18" dur="3.2s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.45;0;0.45" dur="3.2s" repeatCount="indefinite" />
        </circle>

        {/* streetlight */}
        <line x1="1120" y1="640" x2="1120" y2="790" stroke="#2A3B5E" strokeWidth="5" />
        <path d="M1120 640 q0 -18 28 -18" stroke="#2A3B5E" strokeWidth="5" fill="none" />
        <circle cx="1150" cy="622" r="30" fill="#FDE7B0" opacity="0.14" />
        <circle cx="1150" cy="622" r="14" fill="#FDE7B0" opacity="0.22" />
        <circle cx="1150" cy="622" r="6" fill="#FDF0D5" />

        {/* garbage bin */}
        <rect x="120" y="720" width="32" height="44" rx="3" fill="#0E1930" stroke="#2E4A87" strokeWidth="2" />
        <rect x="116" y="713" width="40" height="8" rx="2" fill="#2E4A87" />
      </svg>

      {/* vignette for depth + guaranteed text legibility */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(120% 90% at 50% 30%, transparent 30%, rgba(6,10,20,0.55) 100%), linear-gradient(to bottom, rgba(6,10,20,0.3), rgba(6,10,20,0.75))'
        }}
      />

      {children}
    </div>
  )
}
