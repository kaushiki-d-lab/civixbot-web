import React from 'react'

const base = {
  width: 24,
  height: 24,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.75,
  strokeLinecap: 'round',
  strokeLinejoin: 'round'
}

export const CameraIcon = (props) => (
  <svg {...base} {...props}>
    <path d="M4 8h3l1.5-2h7L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z" />
    <circle cx="12" cy="13" r="3.3" />
  </svg>
)

export const ScanIcon = (props) => (
  <svg {...base} {...props}>
    <path d="M4 8V5a1 1 0 0 1 1-1h3M20 8V5a1 1 0 0 0-1-1h-3M4 16v3a1 1 0 0 0 1 1h3M20 16v3a1 1 0 0 1-1 1h-3" />
    <circle cx="12" cy="12" r="3.2" />
    <path d="M9.5 9.5l1.2 1.2M14.5 14.5l-1.2-1.2" />
  </svg>
)

export const RouteIcon = (props) => (
  <svg {...base} {...props}>
    <rect x="4" y="4" width="7" height="7" rx="1.2" />
    <rect x="13" y="13" width="7" height="7" rx="1.2" />
    <path d="M11 7.5h4a2 2 0 0 1 2 2V13" />
  </svg>
)

export const PinIcon = (props) => (
  <svg {...base} {...props}>
    <path d="M12 21s-6.5-6.1-6.5-11A6.5 6.5 0 0 1 18.5 10c0 4.9-6.5 11-6.5 11z" />
    <circle cx="12" cy="10" r="2.3" />
  </svg>
)

export const ChatIcon = (props) => (
  <svg {...base} {...props}>
    <path d="M4 5h16v11H9l-4 4V5z" />
    <path d="M8 9h8M8 12.5h5" />
  </svg>
)

export const ChartIcon = (props) => (
  <svg {...base} {...props}>
    <path d="M4 20V10M11 20V4M18 20v-7" />
    <path d="M3 20h18" />
  </svg>
)
