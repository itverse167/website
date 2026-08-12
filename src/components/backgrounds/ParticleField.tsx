import { useMemo } from 'react'

interface ParticleFieldProps {
  count?: number
  className?: string
}

/** Lightweight ambient particles (pure CSS, no canvas) — safe to use in multiple sections. */
export default function ParticleField({ count = 26, className = '' }: ParticleFieldProps) {
  const particles = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: 1 + Math.random() * 2,
        duration: 5 + Math.random() * 8,
        delay: Math.random() * 6,
        opacity: 0.25 + Math.random() * 0.5,
      })),
    [count],
  )

  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {particles.map((p) => (
        <span
          key={p.id}
          className="absolute rounded-full bg-primary animate-float"
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: p.size,
            height: p.size,
            opacity: p.opacity,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            boxShadow: '0 0 6px 1px rgba(0,198,255,0.6)',
          }}
        />
      ))}
    </div>
  )
}
