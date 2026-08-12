import { Link } from 'react-router-dom'
import { MessageCircle } from 'lucide-react'
import InstagramIcon from '../ui/InstagramIcon'
import ITVerseLogo from '../logo/ITVerseLogo'
import { footerLinks } from '../../data/nav'
import { verses } from '../../data/verses'

const socials = [
  { label: 'Instagram', href: 'https://www.instagram.com/it.verse.1/', icon: InstagramIcon },
  { label: 'WhatsApp', href: 'https://wa.me/601128528141', icon: MessageCircle },
]

export default function Footer() {
  return (
    <footer className="relative border-t border-line py-16">
      <div className="container-xl grid gap-12 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <ITVerseLogo markSize={40} />
          <p className="mt-5 max-w-xs text-sm text-muted">
            A student-led technology initiative helping students explore technology careers, build practical skills,
            and take their first steps toward professional development.
          </p>
          <div className="mt-6 flex items-center gap-3">
            {socials.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={label}
                className="cursor-hover flex h-9 w-9 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-primary/50 hover:text-ink"
              >
                <Icon size={15} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-mono text-xs uppercase tracking-[0.25em] text-muted">Ecosystem</h4>
          <ul className="mt-5 space-y-3">
            {footerLinks.map((link) => (
              <li key={link.href}>
                <Link to={link.href} className="cursor-hover text-sm text-muted transition-colors hover:text-ink">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-mono text-xs uppercase tracking-[0.25em] text-muted">Verses</h4>
          <ul className="mt-5 grid grid-cols-2 gap-3">
            {verses.map((v) => (
              <li key={v.id}>
                <Link to={v.path} className="cursor-hover text-sm text-muted transition-colors hover:text-ink">
                  {v.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container-xl mt-14 flex flex-col items-center justify-between gap-3 border-t border-line pt-8 text-xs text-muted sm:flex-row">
        <p>&copy; {new Date().getFullYear()} ITVerse. A student-led initiative.</p>
        <p className="font-mono uppercase tracking-[0.3em] text-muted/70">Learn &middot; Build &middot; Grow</p>
      </div>
    </footer>
  )
}
