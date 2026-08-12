import { useParams, Link, Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, CalendarClock, Clock, MapPin, Languages, User, ExternalLink } from 'lucide-react'
import { getNewsBySlug } from '../data/news'
import { getVerseById } from '../data/verses'
import TechGrid from '../components/backgrounds/TechGrid'

export default function NewsDetail() {
  const { slug } = useParams<{ slug: string }>()
  const item = slug ? getNewsBySlug(slug) : undefined

  if (!item) return <Navigate to="/news" replace />

  const relatedVerse = item.relatedVerseId ? getVerseById(item.relatedVerseId) : undefined

  return (
    <>
      <section className="relative overflow-hidden pb-12 pt-36 sm:pt-44">
        <TechGrid opacity={0.4} />
        <div className="container-xl relative">
          <Link to="/news" className="cursor-hover inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-ink">
            <ArrowLeft size={15} /> All News
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-primary/40 bg-primary/10 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-primary">
              {item.category}
            </span>
            <span className="text-xs text-muted">{item.status}</span>
          </div>

          <h1 className="mt-4 max-w-3xl font-display text-3xl font-bold text-ink sm:text-4xl">{item.title}</h1>

          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted">
            <span className="flex items-center gap-2">
              <CalendarClock size={15} className="text-primary" /> {item.date}
            </span>
            {item.time && (
              <span className="flex items-center gap-2">
                <Clock size={15} className="text-primary" /> {item.time}
                {item.duration ? ` · ${item.duration}` : ''}
              </span>
            )}
            {item.location && (
              <span className="flex items-center gap-2">
                <MapPin size={15} className="text-primary" /> {item.location}
              </span>
            )}
            {item.presenter && (
              <span className="flex items-center gap-2">
                <User size={15} className="text-primary" /> {item.presenter}
              </span>
            )}
            {item.language && (
              <span className="flex items-center gap-2">
                <Languages size={15} className="text-primary" /> {item.language}
              </span>
            )}
          </div>
        </div>
      </section>

      <section className="border-t border-line py-16">
        <div className="container-xl grid gap-14 lg:grid-cols-[1.4fr_1fr]">
          <div>
            {item.content.map((para, i) => (
              <p key={i} className="mt-4 leading-relaxed text-muted first:mt-0">
                {para}
              </p>
            ))}

            {item.topics && item.topics.length > 0 && (
              <>
                <h2 className="mt-10 font-display text-xl font-semibold text-ink">Topics covered</h2>
                <div className="mt-5 flex flex-wrap gap-2">
                  {item.topics.map((topic) => (
                    <span key={topic} className="rounded-full border border-line px-3 py-1.5 text-xs text-muted">
                      {topic}
                    </span>
                  ))}
                </div>
              </>
            )}

            {item.agenda && item.agenda.length > 0 && (
              <>
                <h2 className="mt-10 font-display text-xl font-semibold text-ink">Agenda</h2>
                <ul className="mt-5 space-y-3">
                  {item.agenda.map((slot, i) => (
                    <li key={i} className="flex gap-4 border-b border-line pb-3 text-sm last:border-0">
                      <span className="w-20 shrink-0 font-mono text-xs text-primary">{slot.duration}</span>
                      <span className="text-muted">{slot.activity}</span>
                    </li>
                  ))}
                </ul>
              </>
            )}

            {item.deliverables && item.deliverables.length > 0 && (
              <>
                <h2 className="mt-10 font-display text-xl font-semibold text-ink">What you'll leave with</h2>
                <ul className="mt-5 space-y-2.5">
                  {item.deliverables.map((d, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-muted">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary" />
                      {d}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>

          <div className="space-y-6">
            {item.registrationUrl && (
              <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="glass-panel rounded-3xl p-7 text-center">
                <h2 className="font-display text-lg font-semibold text-ink">Ready to join?</h2>
                <p className="mt-2 text-sm text-muted">Registration is open now.</p>
                <a href={item.registrationUrl} target="_blank" rel="noreferrer" className="btn-primary cursor-hover mt-6 w-full">
                  {item.ctaLabel ?? 'Register'} <ExternalLink size={15} />
                </a>
              </motion.div>
            )}

            {relatedVerse && (
              <div className="glass-panel rounded-3xl p-7 text-center">
                <h2 className="font-display text-lg font-semibold text-ink">Related Verse</h2>
                <Link
                  to={relatedVerse.path}
                  className="cursor-hover mt-4 inline-block font-display text-xl font-semibold"
                  style={{ color: relatedVerse.colorFrom }}
                >
                  {relatedVerse.name}
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  )
}
