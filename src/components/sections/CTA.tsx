import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import GlowOrbs from '../backgrounds/GlowOrbs'

export default function CTA() {
  return (
    <section className="relative overflow-hidden py-28">
      <div className="container-xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
          className="glass-panel relative overflow-hidden rounded-[2.5rem] px-8 py-16 text-center sm:px-16"
        >
          <GlowOrbs />
          <div className="relative">
            <h2 className="font-display text-4xl font-semibold text-ink sm:text-5xl">Ready to Start Your Journey?</h2>
            <p className="mx-auto mt-4 max-w-lg text-muted">
              Choose your path. Build your skills. Create your future.
            </p>
            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <Link to="/contact" className="btn-primary cursor-hover">
                Get in Touch <ArrowRight size={16} />
              </Link>
              <Link to="/programs" className="btn-secondary cursor-hover">
                Explore the Verses
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
