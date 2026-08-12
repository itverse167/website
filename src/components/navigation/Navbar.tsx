import { useEffect, useState } from 'react'
import { Link, NavLink as RouterNavLink } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Search, Menu, X, Moon, Sun } from 'lucide-react'
import ITVerseLogo from '../logo/ITVerseLogo'
import { navLinks } from '../../data/nav'
import { useTheme } from '../../context/ThemeContext'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { theme, toggleTheme } = useTheme()

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 24)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? 'border-b border-line bg-base/80 backdrop-blur-xl' : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav className="container-xl flex h-20 items-center justify-between" aria-label="Primary">
        <Link to="/" className="cursor-hover" aria-label="ITVerse home">
          <ITVerseLogo markSize={38} />
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href} className="relative">
              <RouterNavLink
                to={link.href}
                end={link.href === '/'}
                className={({ isActive }) =>
                  `cursor-hover relative block px-4 py-2 text-sm font-medium transition-colors ${
                    isActive ? 'text-ink' : 'text-muted hover:text-ink'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-indicator"
                        className="absolute inset-x-3 -bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-primary to-secondary"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}
                  </>
                )}
              </RouterNavLink>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            aria-label="Search ITVerse"
            className="cursor-hover hidden h-10 w-10 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-primary/50 hover:text-ink sm:flex"
          >
            <Search size={16} />
          </button>
          <button
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            aria-pressed={theme === 'light'}
            onClick={toggleTheme}
            className="cursor-hover hidden h-10 w-10 items-center justify-center rounded-full border border-line text-muted transition-colors hover:border-primary/50 hover:text-ink sm:flex"
          >
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          <Link to="/contact" className="btn-primary cursor-hover hidden sm:inline-flex">
            Join ITVerse
          </Link>
          <button
            aria-label="Toggle menu"
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="cursor-hover flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink lg:hidden"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {open && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="border-t border-line bg-base/95 backdrop-blur-xl lg:hidden"
        >
          <ul className="container-xl flex flex-col gap-1 py-4">
            {navLinks.map((link) => (
              <li key={link.href}>
                <RouterNavLink
                  to={link.href}
                  end={link.href === '/'}
                  onClick={() => setOpen(false)}
                  className={({ isActive }) =>
                    `block rounded-lg px-3 py-3 text-base font-medium transition-colors ${
                      isActive ? 'bg-white/5 text-ink' : 'text-muted hover:bg-white/5 hover:text-ink'
                    }`
                  }
                >
                  {link.label}
                </RouterNavLink>
              </li>
            ))}
            <li className="pt-2">
              <Link to="/contact" onClick={() => setOpen(false)} className="btn-primary w-full">
                Join ITVerse
              </Link>
            </li>
          </ul>
        </motion.div>
      )}
    </header>
  )
}
