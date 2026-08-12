interface TechGridProps {
  className?: string
  opacity?: number
}

/** Subtle animated digital grid, used as an ambient section backdrop. */
export default function TechGrid({ className = '', opacity = 0.5 }: TechGridProps) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 ${className}`}
      style={{
        backgroundImage:
          'linear-gradient(rgba(0,198,255,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(0,198,255,0.12) 1px, transparent 1px)',
        backgroundSize: '52px 52px',
        maskImage: 'radial-gradient(ellipse 70% 60% at 50% 0%, black 40%, transparent 90%)',
        WebkitMaskImage: 'radial-gradient(ellipse 70% 60% at 50% 0%, black 40%, transparent 90%)',
        opacity,
      }}
    />
  )
}
