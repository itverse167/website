import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { CalendarClock, ArrowRight } from 'lucide-react'
import PageHeader from '../components/layout/PageHeader'
import { news } from '../data/news'

const categoryColor: Record<string, string> = {
  EVENT: '#00C6FF',
  WORKSHOP: '#7A3CFF',
  COURSE: '#FFB020',
  ANNOUNCEMENT: '#00D4A4',
  PROJECT: '#5EC8FF',
  COMMUNITY: '#FF62D4',
  CAREER: '#7CFF6B',
}

export default function News() {
  return (
    <>
      <PageHeader
        eyebrow="News & Events"
        title="What's happening at ITVerse"
        subtitle="Workshops, announcements, and milestones — published here as they're confirmed, nothing before."
      />

      <section className="pb-28">
        <div className="container-xl">
          {news.length === 0 ? (
            <p className="text-center text-muted">Nothing published yet — check back soon.</p>
          ) : (
            <div className="mx-auto flex max-w-3xl flex-col gap-5">
              {news.map((item, i) => (
                <motion.div
                  key={item.slug}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                >
                  <Link
                    to={`/news/${item.slug}`}
                    className="cursor-hover group block rounded-2xl border border-line bg-surface/50 p-7 transition-colors hover:border-primary/40"
                  >
                    <div className="flex flex-wrap items-center gap-3">
                      <span
                        className="rounded-full border px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest"
                        style={{ borderColor: `${categoryColor[item.category]}50`, color: categoryColor[item.category] }}
                      >
                        {item.category}
                      </span>
                      <span className="text-xs text-muted">{item.status}</span>
                    </div>
                    <h2 className="mt-4 font-display text-xl font-semibold text-ink transition-colors group-hover:text-primary sm:text-2xl">
                      {item.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{item.shortDescription}</p>
                    <div className="mt-5 flex items-center justify-between">
                      <span className="flex items-center gap-2 text-xs text-muted">
                        <CalendarClock size={14} /> {item.date}
                      </span>
                      <span className="flex items-center gap-1 text-sm font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100">
                        Read more <ArrowRight size={14} />
                      </span>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  )
}
