import { useParams, Link, Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, MessageCircle } from 'lucide-react'
import { getVerseById } from '../data/verses'
import VerseIcon from '../components/verses/VerseIcon'
import TeamAvatar from '../components/team/TeamAvatar'
import TechGrid from '../components/backgrounds/TechGrid'

const statusCopy: Record<string, string> = {
  now: 'Active — mentored today',
  next: 'Coming next',
  future: 'Planned for the future',
}

export default function VersePage() {
  const { verseId } = useParams<{ verseId: string }>()
  const verse = verseId ? getVerseById(verseId) : undefined

  if (!verse) return <Navigate to="/programs" replace />

  const gradient = `linear-gradient(135deg, ${verse.colorFrom}, ${verse.colorTo})`

  return (
    <>
      <section className="relative overflow-hidden pb-16 pt-36 sm:pt-44">
        <TechGrid opacity={0.4} />
        <div
          className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[820px] -translate-x-1/2 rounded-full opacity-25 blur-[130px]"
          style={{ background: `radial-gradient(circle, ${verse.colorFrom}, transparent 65%)` }}
        />
        <div className="container-xl relative">
          <Link to="/programs" className="cursor-hover inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-ink">
            <ArrowLeft size={15} /> All Verses
          </Link>

          <div className="mt-8 flex flex-col items-start gap-6 sm:flex-row sm:items-center">
            <div
              className="flex h-20 w-20 items-center justify-center rounded-3xl border"
              style={{ borderColor: `${verse.colorFrom}55`, color: verse.colorFrom, background: `${verse.colorFrom}14` }}
            >
              <VerseIcon icon={verse.icon} size={36} />
            </div>
            <div>
              <span
                className="rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-widest"
                style={{ borderColor: `${verse.colorFrom}50`, color: verse.colorFrom }}
              >
                {statusCopy[verse.status]}
              </span>
              <h1
                className="mt-3 font-display text-4xl font-bold sm:text-5xl"
                style={{ backgroundImage: gradient, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}
              >
                {verse.name}
              </h1>
              <p className="mt-2 text-muted">{verse.tag}</p>
            </div>
          </div>

          <p className="mt-8 max-w-2xl text-lg text-muted">{verse.description}</p>
          <p className="mt-2 font-mono text-sm italic text-muted/70">"{verse.mission}"</p>
        </div>
      </section>

      <section className="border-t border-line py-16">
        <div className="container-xl grid gap-12 lg:grid-cols-[1fr_1fr]">
          <div>
            <h2 className="font-display text-xl font-semibold text-ink">What this Verse covers</h2>
            <div className="mt-5 flex flex-wrap gap-2">
              {verse.represents.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-line px-3 py-1.5 text-xs text-muted"
                  style={{ borderColor: `${verse.colorFrom}30` }}
                >
                  {item}
                </span>
              ))}
            </div>

            <h2 className="mt-10 font-display text-xl font-semibold text-ink">Career paths</h2>
            <ul className="mt-5 space-y-2.5">
              {verse.careerPaths.map((path) => (
                <li key={path} className="flex items-center gap-2.5 text-sm text-muted">
                  <span className="h-1 w-1 rounded-full" style={{ background: verse.colorFrom }} />
                  {path}
                </li>
              ))}
            </ul>

            <h2 className="mt-10 font-display text-xl font-semibold text-ink">Core skills</h2>
            <ul className="mt-5 space-y-2.5">
              {verse.skills.map((skill) => (
                <li key={skill} className="flex items-center gap-2.5 text-sm text-muted">
                  <span className="h-1 w-1 rounded-full" style={{ background: verse.colorFrom }} />
                  {skill}
                </li>
              ))}
            </ul>

            {verse.certifications.length > 0 && (
              <>
                <h2 className="mt-10 font-display text-xl font-semibold text-ink">Relevant certifications</h2>
                <ul className="mt-5 space-y-2.5">
                  {verse.certifications.map((cert) => (
                    <li key={cert} className="flex items-center gap-2.5 text-sm text-muted">
                      <span className="h-1 w-1 rounded-full" style={{ background: verse.colorFrom }} />
                      {cert}
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>

          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="glass-panel rounded-3xl p-8 text-center"
            >
              <h2 className="font-display text-lg font-semibold text-ink">Mentor</h2>
              {verse.mentor.status === 'active' ? (
                <div className="mt-6 flex flex-col items-center">
                  <TeamAvatar initials={verse.mentor.name.split(' ').map((n) => n[0]).join('')} color={verse.colorFrom} />
                  <p className="mt-4 font-display font-semibold text-ink">{verse.mentor.name}</p>
                  <p className="text-sm text-muted">{verse.mentor.role}</p>
                </div>
              ) : (
                <div className="mt-6 flex flex-col items-center">
                  <div
                    className="flex h-[88px] w-[88px] items-center justify-center rounded-2xl border border-dashed"
                    style={{ borderColor: `${verse.colorFrom}45` }}
                  >
                    <span className="text-2xl" style={{ color: verse.colorFrom }}>
                      ?
                    </span>
                  </div>
                  <p className="mt-4 text-sm text-muted">Mentor coming soon</p>
                </div>
              )}
            </motion.div>

            <div className="glass-panel mt-6 rounded-3xl p-8 text-center">
              <h2 className="font-display text-lg font-semibold text-ink">Interested in {verse.name}?</h2>
              <p className="mt-2 text-sm text-muted">Reach out and we'll keep you posted as this Verse develops.</p>
              <Link to="/contact" className="btn-primary cursor-hover mt-6 w-full">
                <MessageCircle size={16} /> Get in Touch
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
