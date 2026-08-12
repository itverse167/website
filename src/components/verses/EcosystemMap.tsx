import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { verses } from '../../data/verses'
import VerseIcon from './VerseIcon'
import ITVerseMark from '../logo/ITVerseMark'

// Positions around the hub, expressed as angle (degrees) for a clean radial layout.
const angleStep = 360 / verses.length

/**
 * The signature ITVerse interactive ecosystem: a central hub with six orbiting
 * Verse nodes. Hovering a node highlights its connection line and reveals a
 * short description; clicking it navigates to that Verse's dedicated page.
 */
export default function EcosystemMap() {
  const [active, setActive] = useState<string | null>(null)

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[600px]">
      {/* connection lines */}
      <svg viewBox="0 0 100 100" className="pointer-events-none absolute inset-0 h-full w-full">
        {verses.map((verse, i) => {
          const angle = (angleStep * i - 90) * (Math.PI / 180)
          const x = 50 + 38 * Math.cos(angle)
          const y = 50 + 38 * Math.sin(angle)
          const isActive = active === verse.id
          return (
            <line
              key={verse.id}
              x1="50"
              y1="50"
              x2={x}
              y2={y}
              stroke={verse.colorFrom}
              strokeWidth={isActive ? 0.6 : 0.25}
              opacity={isActive ? 0.9 : 0.35}
              style={{ transition: 'all 0.3s ease' }}
            />
          )
        })}
      </svg>

      {/* central hub */}
      <div className="glass-panel absolute left-1/2 top-1/2 flex h-24 w-24 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full text-center sm:h-28 sm:w-28">
        <ITVerseMark size={34} />
        <span className="mt-1 font-mono text-[8px] uppercase tracking-widest text-muted">Core</span>
      </div>

      {/* verse nodes */}
      {verses.map((verse, i) => {
        const angle = (angleStep * i - 90) * (Math.PI / 180)
        const x = 50 + 38 * Math.cos(angle)
        const y = 50 + 38 * Math.sin(angle)
        const isActive = active === verse.id

        return (
          <Link
            key={verse.id}
            to={verse.path}
            onMouseEnter={() => setActive(verse.id)}
            onMouseLeave={() => setActive(null)}
            onFocus={() => setActive(verse.id)}
            onBlur={() => setActive(null)}
            className="cursor-hover absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${x}%`, top: `${y}%` }}
          >
            <motion.div
              animate={{ scale: isActive ? 1.15 : 1 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className="glass-panel flex h-14 w-14 flex-col items-center justify-center rounded-2xl sm:h-16 sm:w-16"
              style={{
                borderColor: isActive ? `${verse.colorFrom}80` : undefined,
                boxShadow: isActive ? `0 0 30px -6px ${verse.colorFrom}` : undefined,
                color: verse.colorFrom,
              }}
            >
              <VerseIcon icon={verse.icon} size={22} />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: isActive ? 1 : 0, y: isActive ? 0 : 4 }}
              className="glass-panel pointer-events-none absolute left-1/2 top-full mt-2 w-40 -translate-x-1/2 rounded-xl p-3 text-center"
            >
              <p className="font-display text-xs font-semibold text-ink">{verse.name}</p>
              <p className="mt-1 text-[10px] leading-snug text-muted">{verse.tag}</p>
            </motion.div>
          </Link>
        )
      })}
    </div>
  )
}
