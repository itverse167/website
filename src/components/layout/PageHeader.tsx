import { motion } from 'framer-motion'
import TechGrid from '../backgrounds/TechGrid'

interface PageHeaderProps {
  eyebrow: string
  title: string
  subtitle?: string
  accent?: string
}

/** Consistent header banner used at the top of every routed page (except Home, which has its own hero). */
export default function PageHeader({ eyebrow, title, subtitle, accent }: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden pb-16 pt-36 sm:pt-44">
      <TechGrid opacity={0.4} />
      <div
        className="pointer-events-none absolute left-1/2 top-0 h-[360px] w-[720px] -translate-x-1/2 rounded-full opacity-25 blur-[120px]"
        style={{ background: `radial-gradient(circle, ${accent ?? '#00C6FF'}, transparent 65%)` }}
      />
      <div className="container-xl relative text-center">
        <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="eyebrow justify-center">
          {eyebrow}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="mt-3 font-display text-4xl font-semibold text-ink sm:text-5xl"
        >
          {title}
        </motion.h1>
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mx-auto mt-4 max-w-2xl text-muted"
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  )
}
