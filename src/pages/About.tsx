import { motion } from 'framer-motion'
import PageHeader from '../components/layout/PageHeader'
import TeamAvatar from '../components/team/TeamAvatar'
import { team } from '../data/team'
import { roadmapPhases } from '../data/roadmapPhases'
import { getVerseById } from '../data/verses'

export default function About() {
  return (
    <>
      <PageHeader
        eyebrow="About ITVerse"
        title="More than a classroom."
        subtitle="We believe university should be more than a classroom. Students should leave understanding not only what they studied, but where their skills can take them."
      />

      <section className="py-16">
        <div className="container-xl grid gap-16 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-2xl font-semibold text-ink">What ITVerse is</h2>
            <p className="mt-4 leading-relaxed text-muted">
              ITVerse is a student-led technology initiative — not a registered company, accredited institution, or
              university organization. It's being built by students, for students, with the long-term goal of
              creating a platform and community that helps university students understand the technology industry
              and make better decisions about their professional careers.
            </p>
            <p className="mt-4 leading-relaxed text-muted">
              Many students study a technology-related degree without a clear picture of the career paths available
              to them, how Networking differs from Cybersecurity, AI, Software Development, Cloud, or Data, which
              certifications are actually worth pursuing, or how to gain practical experience before graduating.
              ITVerse exists to help answer those questions.
            </p>
          </div>
          <div>
            <h2 className="font-display text-2xl font-semibold text-ink">Our philosophy</h2>
            <p className="mt-4 leading-relaxed text-muted">
              Projects, certifications, workshops, courses, career guidance, practical learning, and mentorship — all
              organized around six specialized Verses that mirror the real domains of the IT industry.
            </p>
            <p className="mt-4 leading-relaxed text-muted">
              We're intentionally honest about where we are: this is the beginning of an ecosystem, built one real
              workshop, one real mentor, and one real project at a time — not a finished institution.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-line py-20">
        <div className="container-xl">
          <div className="text-center">
            <p className="eyebrow justify-center">Roadmap</p>
            <h2 className="section-heading mt-3">Where we are — and where we're going.</h2>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {roadmapPhases.map((phase, i) => (
              <motion.div
                key={phase.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className={`glass-panel rounded-2xl p-7 ${phase.id === 'now' ? 'ring-1 ring-primary/40' : ''}`}
              >
                <span
                  className={`font-mono text-[11px] uppercase tracking-[0.25em] ${
                    phase.id === 'now' ? 'text-primary' : 'text-muted'
                  }`}
                >
                  {phase.label}
                </span>
                <ul className="mt-4 space-y-2.5">
                  {phase.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-muted">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-primary" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line py-20">
        <div className="container-xl">
          <div className="text-center">
            <p className="eyebrow justify-center">Who's Behind It</p>
            <h2 className="section-heading mt-3">The team, so far.</h2>
            <p className="mx-auto mt-4 max-w-lg text-muted">
              Real people, real roles. Photos aren't available yet — these are placeholder identity marks, not
              stand-ins for real photography.
            </p>
          </div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((member, i) => {
              const verse = member.verseId ? getVerseById(member.verseId) : undefined
              return (
                <motion.div
                  key={member.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="glass-panel flex flex-col items-center rounded-2xl p-8 text-center"
                >
                  <TeamAvatar initials={member.initials} color={member.accentColor} />
                  <h3 className="mt-5 font-display text-lg font-semibold text-ink">{member.name}</h3>
                  <p className="mt-1 text-sm text-muted">{member.role}</p>
                  {member.bio && <p className="mt-3 text-xs leading-relaxed text-muted/80">{member.bio}</p>}
                  {verse && (
                    <span
                      className="mt-4 rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-wider"
                      style={{ borderColor: `${verse.colorFrom}40`, color: verse.colorFrom }}
                    >
                      {verse.name}
                    </span>
                  )}
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>
    </>
  )
}
