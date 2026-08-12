import { motion } from 'framer-motion'
import TechGrid from '../backgrounds/TechGrid'

const steps = ['Learn', 'Build', 'Grow']

export default function Mission() {
  return (
    <section className="relative overflow-hidden py-28">
      <TechGrid opacity={0.35} />
      <div
        className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-20 blur-[130px]"
        style={{ background: 'radial-gradient(circle, #7A3CFF, transparent 65%)' }}
      />

      <div className="container-xl relative text-center">
        <p className="eyebrow justify-center">Our Mission</p>
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-heading mx-auto mt-4 max-w-3xl"
        >
          Empowering individuals with future-ready skills, real-world experience, and a global technology community.
        </motion.h2>

        <div className="mx-auto mt-16 flex max-w-xl items-center justify-between">
          {steps.map((step, i) => (
            <div key={step} className="flex flex-1 items-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.7 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2, duration: 0.5 }}
                className="glass-panel flex h-20 w-20 flex-col items-center justify-center rounded-2xl"
                style={{ boxShadow: `0 0 30px -8px rgba(0,198,255,0.4)` }}
              >
                <span className="font-display text-sm font-semibold uppercase tracking-wide text-ink">{step}</span>
              </motion.div>
              {i < steps.length - 1 && (
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.2 + 0.15, duration: 0.5 }}
                  className="h-px flex-1 origin-left bg-gradient-to-r from-primary via-secondary to-[#00D4A4]"
                />
              )}
            </div>
          ))}
        </div>
        <p className="mt-6 text-sm text-muted">One continuous path — from your first lesson to your first offer.</p>
      </div>
    </section>
  )
}
