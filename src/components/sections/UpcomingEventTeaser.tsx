import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { CalendarClock, Clock, MapPin, ArrowRight } from 'lucide-react'
import { news } from '../../data/news'

/** Homepage teaser for the next upcoming event/workshop — pulls straight from src/data/news.ts. */
export default function UpcomingEventTeaser() {
  const upcoming = news.find((n) => n.status === 'Upcoming')
  if (!upcoming) return null

  return (
    <section className="relative py-28">
      <div className="container-xl">
        <div className="text-center">
          <p className="eyebrow justify-center">Upcoming</p>
          <h2 className="section-heading mt-3">Next on ITVerse</h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
          className="glass-panel mx-auto mt-12 max-w-3xl rounded-3xl p-8 sm:p-10"
        >
          <span className="rounded-full border border-primary/40 bg-primary/10 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-primary">
            {upcoming.category} &middot; {upcoming.status}
          </span>
          <h3 className="mt-4 font-display text-2xl font-semibold text-ink sm:text-3xl">{upcoming.title}</h3>
          <p className="mt-3 text-muted">{upcoming.shortDescription}</p>

          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
            <span className="flex items-center gap-2">
              <CalendarClock size={15} className="text-primary" /> {upcoming.date}
            </span>
            {upcoming.time && (
              <span className="flex items-center gap-2">
                <Clock size={15} className="text-primary" /> {upcoming.time}
              </span>
            )}
            {upcoming.location && (
              <span className="flex items-center gap-2">
                <MapPin size={15} className="text-primary" /> {upcoming.location}
              </span>
            )}
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link to={`/news/${upcoming.slug}`} className="btn-primary cursor-hover">
              View Details <ArrowRight size={16} />
            </Link>
            {upcoming.registrationUrl && (
              <a href={upcoming.registrationUrl} target="_blank" rel="noreferrer" className="btn-secondary cursor-hover">
                Register Now
              </a>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
