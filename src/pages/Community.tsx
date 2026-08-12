import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { GraduationCap, Code2, Cpu, ShieldCheck, Cloud as CloudIcon, BarChart3, MessageCircle } from 'lucide-react'
import PageHeader from '../components/layout/PageHeader'
import NetworkLines from '../components/backgrounds/NetworkLines'
import { verses } from '../data/verses'

const roles = [
  { label: 'Students', icon: GraduationCap },
  { label: 'Developers', icon: Code2 },
  { label: 'Network Engineers', icon: Cpu },
  { label: 'AI Learners', icon: BarChart3 },
  { label: 'Cloud Engineers', icon: CloudIcon },
  { label: 'Security Enthusiasts', icon: ShieldCheck },
]

export default function Community() {
  return (
    <>
      <PageHeader
        eyebrow="Community"
        title="Learn Together. Build Together."
        subtitle="ITVerse is being built around a simple idea: the best way to learn IT is alongside people building the same future — across every Verse."
        accent="#7A3CFF"
      />

      <section className="relative overflow-hidden py-16">
        <NetworkLines className="opacity-30" />
        <div className="container-xl relative">
          <div className="mx-auto grid max-w-3xl grid-cols-2 gap-5 sm:grid-cols-3">
            {roles.map((role, i) => (
              <motion.div
                key={role.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.45, delay: i * 0.07 }}
                className="glass-panel flex flex-col items-center gap-3 rounded-2xl px-4 py-7"
              >
                <role.icon size={22} className="text-primary" strokeWidth={1.6} />
                <span className="text-sm font-medium text-ink">{role.label}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line py-20">
        <div className="container-xl">
          <div className="text-center">
            <p className="eyebrow justify-center">Around the Verses</p>
            <h2 className="section-heading mt-3">One community, six domains.</h2>
          </div>
          <div className="mt-12 flex flex-wrap justify-center gap-4">
            {verses.map((verse) => (
              <Link
                key={verse.id}
                to={verse.path}
                className="cursor-hover rounded-full border px-5 py-2.5 text-sm font-medium transition-transform hover:-translate-y-0.5"
                style={{ borderColor: `${verse.colorFrom}45`, color: verse.colorFrom }}
              >
                {verse.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-line py-20 text-center">
        <div className="container-xl">
          <h2 className="section-heading">Where the community actually happens — for now</h2>
          <p className="mx-auto mt-4 max-w-lg text-muted">
            While the platform is being built, the ITVerse community lives on WhatsApp and Instagram. Join in — it's
            the fastest way to hear about workshops and new Verses first.
          </p>
          <Link to="/contact" className="btn-primary cursor-hover mt-8 inline-flex">
            <MessageCircle size={16} /> Join the Conversation
          </Link>
        </div>
      </section>
    </>
  )
}
