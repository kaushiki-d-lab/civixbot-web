import React from 'react'

/**
 * Logo mark: a location pin (the civic report) fused with a chat-bubble
 * notch (the "bot" conversation) and a small pulse dot (live tracking).
 * variant="light" is for use on dark/gradient surfaces (white wordmark).
 */
export default function Logo({ size = 36, showWordmark = true, variant = 'dark', className = '' }) {
  const wordmarkColor = variant === 'light' ? 'text-white' : 'text-ink'

  return (
    <div className={`inline-flex items-center gap-2.5 group ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="transition-transform duration-300 ease-out [transform-style:preserve-3d] group-hover:[transform:perspective(300px)_rotateY(18deg)_rotateX(6deg)]"
      >
        <defs>
          <linearGradient id="civixLogoGrad" x1="4" y1="4" x2="44" y2="44" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F5A623" />
            <stop offset="100%" stopColor="#16213E" />
          </linearGradient>
        </defs>
        {/* pin body */}
        <path
          d="M24 4C14.6 4 7 11.6 7 21c0 12.6 15.2 22 16.1 22.6a1.7 1.7 0 0 0 1.8 0C25.8 43 41 33.6 41 21 41 11.6 33.4 4 24 4z"
          fill="url(#civixLogoGrad)"
        />
        {/* chat-bubble notch cut from the pin's core (the "bot") */}
        <circle cx="24" cy="20" r="9.5" fill="#16213E" />
        <circle cx="20" cy="20" r="1.6" fill="#FDF0D5" />
        <circle cx="24" cy="20" r="1.6" fill="#FDF0D5" />
        <circle cx="28" cy="20" r="1.6" fill="#FDF0D5" />
      </svg>
      {showWordmark && (
        <span className={`font-display font-semibold text-lg tracking-tight ${wordmarkColor}`}>
          Civix<span className="text-coral">Bot</span>
        </span>
      )}
    </div>
  )
}
