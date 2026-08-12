import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Hero from '../components/hero/Hero'
import WhyITVerse from '../components/sections/WhyITVerse'
import Mission from '../components/sections/Mission'
import EcosystemMap from '../components/verses/EcosystemMap'
import UpcomingEventTeaser from '../components/sections/UpcomingEventTeaser'
import CTA from '../components/sections/CTA'

export default function Home() {
  return (
    <>
      <Hero />

      <section className="relative py-28">
        <div className="container-xl">
          <div className="text-center">
            <p className="eyebrow justify-center">The ITVerse Ecosystem</p>
            <h2 className="section-heading mt-3">One core. Six worlds.</h2>
            <p className="mx-auto mt-4 max-w-xl text-muted">
              Hover a node to preview a Verse, or click through to explore its full learning path.
            </p>
          </div>

          <div className="mt-14">
            <EcosystemMap />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-14 text-center"
          >
            <Link to="/programs" className="btn-primary cursor-hover">
              Explore All Verses <ArrowRight size={16} />
            </Link>
          </motion.div>
        </div>
      </section>

      <WhyITVerse />
      <Mission />
      <UpcomingEventTeaser />
      <CTA />
    </>
  )
}
