import ITVerseMark from './ITVerseMark'

interface ITVerseLogoProps {
  className?: string
  markSize?: number
  showTagline?: boolean
}

/**
 * Full lockup: mark + "ITVerse" wordmark + optional "Learn · Build · Grow" tagline.
 * Used in the navbar and footer.
 */
export default function ITVerseLogo({ className = '', markSize = 40, showTagline = true }: ITVerseLogoProps) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <ITVerseMark size={markSize} />
      <div className="flex flex-col leading-none">
        <span className="font-display text-xl font-semibold tracking-tight text-ink">
          IT<span className="bg-gradient-to-r from-primary via-[#7A3CFF] to-[#00D4A4] bg-clip-text text-transparent">Verse</span>
        </span>
        {showTagline && (
          <span className="mt-1 font-mono text-[9px] uppercase tracking-[0.3em] text-muted">
            Learn &middot; Build &middot; Grow
          </span>
        )}
      </div>
    </div>
  )
}
