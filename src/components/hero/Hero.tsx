import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, CalendarClock } from 'lucide-react'
import HeroVisual from './HeroVisual'
import TechGrid from '../backgrounds/TechGrid'
import GlowOrbs from '../backgrounds/GlowOrbs'

const fadeUp = {
  hidden: { opacity: 0, y: 22 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.15 * i, duration: 0.7, ease: 'easeOut' as const },
  }),
}

const credibility = ['Built by students, for students.', 'Learn from real experience.', 'Explore technology beyond the classroom.']

export default function Hero() {
  return (
    <section className="relative overflow-hidden pb-24 pt-32 sm:pt-40">
      <TechGrid />
      <GlowOrbs />

      <div className="container-xl relative grid items-center gap-16 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <motion.span
            custom={0}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="eyebrow glass-panel rounded-full px-4 py-2"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            A Student-Led Tech Initiative
          </motion.span>

          <motion.h1
            custom={1}
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            className="mt-6 text-4xl font-semibold leading-[1.08] text-ink sm:text-5xl lg:text-6xl"
          >
            Beyond
            <br />
            <span className="bg-gradient-to-r from-primary via-[#8B7CFF] to-secondary bg-clip-text text-transparent">
              The Classroom.
            </span>
          </motion.h1>

          <motion.p custom={2} initial="hidden" animate="visible" variants={fadeUp} className="mt-4 font-mono text-sm uppercase tracking-[0.3em] text-primary/80">
            Explore &middot; Build &middot; Grow
          </motion.p>

          <motion.p custom={2.4} initial="hidden" animate="visible" variants={fadeUp} className="mt-5 max-w-xl text-lg text-muted">
            ITVerse is a student-led technology ecosystem helping university students discover what the IT industry
            actually looks like — and take real first steps toward a career in it, across six specialized Verses.
          </motion.p>

          <motion.div custom={3} initial="hidden" animate="visible" variants={fadeUp} className="mt-9 flex flex-wrap items-center gap-4">
            <Link to="/programs" className="btn-primary cursor-hover">
              Explore the Verses <ArrowRight size={16} />
            </Link>
            <Link to="/news" className="btn-secondary cursor-hover">
              Upcoming Events <CalendarClock size={16} />
            </Link>
          </motion.div>

          <motion.ul custom={4} initial="hidden" animate="visible" variants={fadeUp} className="mt-10 space-y-2">
            {credibility.map((line) => (
              <li key={line} className="flex items-center gap-2 text-sm text-muted">
                <span className="h-1 w-1 rounded-full bg-primary" />
                {line}
              </li>
            ))}
          </motion.ul>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
        >
          <HeroVisual />
        </motion.div>
      </div>
    </section>
  )
}
