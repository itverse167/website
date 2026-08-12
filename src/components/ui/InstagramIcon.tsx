interface InstagramIconProps {
  size?: number
  className?: string
}

/** lucide-react dropped brand icons — this is a minimal line-art Instagram glyph in the same visual style. */
export default function InstagramIcon({ size = 16, className = '' }: InstagramIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="17.3" cy="6.7" r="1.1" fill="currentColor" />
    </svg>
  )
}
