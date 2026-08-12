import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import type { Verse } from '../../types'
import VerseIcon from './VerseIcon'

interface VerseCardProps {
  verse: Verse
  index: number
}

const statusLabel: Record<Verse['status'], string> = {
  now: 'Active',
  next: 'Coming Next',
  future: 'Future',
}

export default function VerseCard({ verse, index }: VerseCardProps) {
  const [hovered, setHovered] = useState(false)
  const [tilt, setTilt] = useState({ x: 0, y: 0 })

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const rect = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({ x: py * -6, y: px * 8 })
  }

  const gradient = `linear-gradient(135deg, ${verse.colorFrom}, ${verse.colorTo})`

  return (
    <motion.article
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.55, delay: (index % 3) * 0.08, ease: 'easeOut' }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false)
        setTilt({ x: 0, y: 0 })
      }}
      style={{ transform: `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}
      className="group relative overflow-hidden rounded-3xl border border-line bg-surface/60 p-7 transition-[border-color,transform] duration-300 will-change-transform"
    >
      <div
        className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full blur-3xl transition-opacity duration-500"
        style={{ background: gradient, opacity: hovered ? 0.35 : 0.12 }}
      />
      {hovered && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {Array.from({ length: 10 }).map((_, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, x: '50%', y: '60%' }}
              animate={{
                opacity: [0, 0.8, 0],
                x: `${20 + Math.random() * 60}%`,
                y: `${10 + Math.random() * 50}%`,
              }}
              transition={{ duration: 1.6 + Math.random(), repeat: Infinity, delay: i * 0.12 }}
              className="absolute h-1 w-1 rounded-full"
              style={{ background: verse.colorFrom }}
            />
          ))}
        </div>
      )}

      <div className="relative flex items-start justify-between">
        <div
          className="flex h-14 w-14 items-center justify-center rounded-2xl border transition-transform duration-300 group-hover:scale-110"
          style={{ borderColor: `${verse.colorFrom}55`, color: verse.colorFrom, background: `${verse.colorFrom}14` }}
        >
          <VerseIcon icon={verse.icon} />
        </div>
        <span
          className="rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider"
          style={{ borderColor: `${verse.colorFrom}40`, color: verse.colorFrom }}
        >
          {statusLabel[verse.status]}
        </span>
      </div>

      <h3
        className="relative mt-6 font-display text-2xl font-semibold"
        style={{ backgroundImage: gradient, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}
      >
        {verse.name}
      </h3>
      <p className="relative mt-3 text-sm leading-relaxed text-muted">{verse.description}</p>

      <Link
        to={verse.path}
        aria-label={`Explore ${verse.name}`}
        className="cursor-hover relative mt-6 flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-300 group-hover:translate-x-1"
        style={{ borderColor: `${verse.colorFrom}55`, color: verse.colorFrom }}
      >
        <ArrowUpRight size={16} />
      </Link>
    </motion.article>
  )
}
