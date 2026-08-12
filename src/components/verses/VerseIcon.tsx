import type { Verse } from '../../types'

interface VerseIconProps {
  icon: Verse['icon']
  size?: number
  className?: string
}

/**
 * Custom line-art icon per Verse domain. Uses currentColor so it can be
 * tinted via a parent's `text-*` class or inline style.
 */
export default function VerseIcon({ icon, size = 28, className = '' }: VerseIconProps) {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 32 32',
    fill: 'none',
    className,
    'aria-hidden': true,
  }

  switch (icon) {
    case 'net':
      return (
        <svg {...common}>
          <circle cx="16" cy="16" r="11" stroke="currentColor" strokeWidth="1.4" />
          <ellipse cx="16" cy="16" rx="11" ry="4.4" stroke="currentColor" strokeWidth="1.1" opacity="0.7" />
          <path d="M16 5v22M5 16h22" stroke="currentColor" strokeWidth="1.1" opacity="0.6" />
          <circle cx="16" cy="5" r="1.3" fill="currentColor" />
          <circle cx="27" cy="16" r="1.3" fill="currentColor" />
          <circle cx="16" cy="27" r="1.3" fill="currentColor" />
          <circle cx="5" cy="16" r="1.3" fill="currentColor" />
        </svg>
      )
    case 'ai':
      return (
        <svg {...common}>
          <path d="M16 5c-3.6 0-6 2.6-6 5.6 0 1.7.8 2.9 1.6 3.9-1 .8-1.6 2-1.6 3.5 0 3 2.4 5.4 5.4 5.4h.6" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
          <path d="M16 5c3.6 0 6 2.6 6 5.6 0 1.7-.8 2.9-1.6 3.9 1 .8 1.6 2 1.6 3.5 0 3-2.4 5.4-5.4 5.4h-.6" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
          <circle cx="11.5" cy="11" r="1.1" fill="currentColor" />
          <circle cx="20.5" cy="11" r="1.1" fill="currentColor" />
          <circle cx="12" cy="18" r="1.1" fill="currentColor" />
          <circle cx="20" cy="18" r="1.1" fill="currentColor" />
          <path d="M16 5v18.4" stroke="currentColor" strokeWidth="1.1" opacity="0.5" />
        </svg>
      )
    case 'data':
      return (
        <svg {...common}>
          <ellipse cx="16" cy="8" rx="9" ry="3.4" stroke="currentColor" strokeWidth="1.3" />
          <path d="M7 8v16c0 1.9 4 3.4 9 3.4s9-1.5 9-3.4V8" stroke="currentColor" strokeWidth="1.3" />
          <path d="M7 16c0 1.9 4 3.4 9 3.4s9-1.5 9-3.4" stroke="currentColor" strokeWidth="1.3" />
        </svg>
      )
    case 'cloud':
      return (
        <svg {...common}>
          <path
            d="M10.5 22.5a5.5 5.5 0 0 1-.9-10.92A6.5 6.5 0 0 1 22 10.6a4.8 4.8 0 0 1 3 11.9H10.5Z"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          <path d="M13 26v2M16 26v3M19 26v2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      )
    case 'cyber':
      return (
        <svg {...common}>
          <path d="M16 5.2 25 9v7c0 6-3.8 10.6-9 12.8C10.8 26.6 7 22 7 16V9l9-3.8Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
          <rect x="12.3" y="15" width="7.4" height="6" rx="1.2" stroke="currentColor" strokeWidth="1.2" />
          <path d="M14 15v-2a2 2 0 1 1 4 0v2" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      )
    case 'de':
      return (
        <svg {...common}>
          <path d="M11 10 5 16l6 6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M21 10l6 6-6 6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M18 7l-4 18" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" opacity="0.75" />
        </svg>
      )
  }
}
