import { motion } from 'framer-motion'
import { GraduationCap, Code2, TrendingUp, Users } from 'lucide-react'
import { pillars } from '../../data/pillars'

const icons = { learn: GraduationCap, build: Code2, grow: TrendingUp, connect: Users }

export default function WhyITVerse() {
  return (
    <section className="relative py-28">
      <div className="container-xl">
        <div className="text-center">
          <p className="eyebrow justify-center">Why ITVerse?</p>
          <h2 className="section-heading mt-3">A complete loop, not just courses.</h2>
        </div>

        <div className="relative mt-16 grid gap-6 md:grid-cols-4">
          {/* connecting line */}
          <div className="pointer-events-none absolute left-0 right-0 top-9 hidden h-px bg-gradient-to-r from-transparent via-primary/25 to-transparent md:block" />

          {pillars.map((pillar, i) => {
            const Icon = icons[pillar.icon]
            return (
              <motion.div
                key={pillar.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative flex flex-col items-center text-center"
              >
                <div className="glass-panel relative z-10 flex h-[72px] w-[72px] items-center justify-center rounded-2xl text-primary">
                  <Icon size={28} strokeWidth={1.6} />
                </div>
                <h3 className="mt-5 font-display text-lg font-semibold text-ink">{pillar.title}</h3>
                <p className="mt-2 max-w-[220px] text-sm text-muted">{pillar.description}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
