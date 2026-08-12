interface ITVerseMarkProps {
  size?: number
  className?: string
}

/**
 * The compact circular ITVerse mark — used in the navbar, favicon-scale
 * contexts, and anywhere the full wordmark won't fit.
 */
export default function ITVerseMark({ size = 40, className = '' }: ITVerseMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      className={className}
      role="img"
      aria-label="ITVerse mark"
    >
      <defs>
        <linearGradient id="mark-ring" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#00C6FF" />
          <stop offset="55%" stopColor="#7A3CFF" />
          <stop offset="100%" stopColor="#00D4A4" />
        </linearGradient>
        <linearGradient id="mark-text" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#00E5FF" />
          <stop offset="100%" stopColor="#8B5CFF" />
        </linearGradient>
      </defs>
      <circle cx="20" cy="20" r="18" stroke="url(#mark-ring)" strokeWidth="1.4" opacity="0.7" />
      <circle cx="20" cy="4" r="1.4" fill="#00E5FF" />
      <circle cx="35" cy="22" r="1.1" fill="#7A3CFF" />
      <circle cx="9" cy="33" r="1.1" fill="#00D4A4" />
      <text
        x="20"
        y="27"
        textAnchor="middle"
        fontFamily="Space Grotesk, sans-serif"
        fontWeight="700"
        fontSize="17"
        fill="url(#mark-text)"
      >
        IT
      </text>
    </svg>
  )
}
