import { motion } from 'framer-motion'
import { MessageCircle, ArrowUpRight } from 'lucide-react'
import PageHeader from '../components/layout/PageHeader'
import InstagramIcon from '../components/ui/InstagramIcon'

const channels = [
  {
    id: 'whatsapp',
    label: 'Message us on WhatsApp',
    detail: '+60 11-2852 8141',
    href: 'https://wa.me/601128528141',
    icon: MessageCircle,
    color: '#00D4A4',
  },
  {
    id: 'instagram',
    label: 'Follow / DM on Instagram',
    detail: '@it.verse.1',
    href: 'https://www.instagram.com/it.verse.1/',
    icon: InstagramIcon,
    color: '#FF62D4',
  },
]

export default function Contact() {
  return (
    <>
      <PageHeader
        eyebrow="Contact"
        title="Let's talk."
        subtitle="Keeping this simple on purpose — no forms to fill out. Reach us directly on WhatsApp or Instagram."
        accent="#00D4A4"
      />

      <section className="pb-28">
        <div className="container-xl">
          <div className="mx-auto grid max-w-2xl gap-6 sm:grid-cols-2">
            {channels.map((channel, i) => (
              <motion.a
                key={channel.id}
                href={channel.href}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="cursor-hover group glass-panel flex flex-col items-center gap-4 rounded-3xl p-10 text-center transition-transform hover:-translate-y-1"
              >
                <div
                  className="flex h-16 w-16 items-center justify-center rounded-2xl"
                  style={{ background: `${channel.color}18`, color: channel.color }}
                >
                  <channel.icon size={28} strokeWidth={1.6} />
                </div>
                <div>
                  <p className="font-display text-lg font-semibold text-ink">{channel.label}</p>
                  <p className="mt-1 text-sm text-muted">{channel.detail}</p>
                </div>
                <span className="flex items-center gap-1 text-xs font-medium opacity-0 transition-opacity group-hover:opacity-100" style={{ color: channel.color }}>
                  Open <ArrowUpRight size={13} />
                </span>
              </motion.a>
            ))}
          </div>

          <p className="mx-auto mt-10 max-w-lg text-center text-sm text-muted">
            A dedicated ITVerse email will be added here once one exists — for now, WhatsApp and Instagram are the
            fastest ways to reach us.
          </p>
        </div>
      </section>
    </>
  )
}
