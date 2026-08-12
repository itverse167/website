interface GlowOrbsProps {
  className?: string
}

/** Two soft radial-gradient orbs for ambient depth behind a section. */
export default function GlowOrbs({ className = '' }: GlowOrbsProps) {
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      <div
        className="absolute -left-40 top-10 h-[420px] w-[420px] rounded-full opacity-30 blur-[110px] animate-pulse-slow"
        style={{ background: 'radial-gradient(circle, #00C6FF, transparent 70%)' }}
      />
      <div
        className="absolute -right-32 bottom-0 h-[460px] w-[460px] rounded-full opacity-25 blur-[120px] animate-pulse-slow"
        style={{ background: 'radial-gradient(circle, #7A3CFF, transparent 70%)', animationDelay: '1.5s' }}
      />
    </div>
  )
}
