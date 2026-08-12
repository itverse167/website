import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import ITVerseMark from '../logo/ITVerseMark'

interface LoaderProps {
  onDone?: () => void
}

/** Brief entrance sequence: mark -> ITVerse -> tagline -> reveal the site. Kept short by design. */
export default function Loader({ onDone }: LoaderProps) {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false)
      onDone?.()
    }, 1500)
    return () => clearTimeout(timer)
  }, [onDone])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[999] flex flex-col items-center justify-center bg-base"
          exit={{ opacity: 0, filter: 'blur(6px)' }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
        >
          <motion.div
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <ITVerseMark size={64} />
          </motion.div>
          <motion.span
            className="mt-4 font-display text-2xl font-semibold text-ink"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.5 }}
          >
            IT<span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Verse</span>
          </motion.span>
          <motion.span
            className="mt-2 font-mono text-[10px] uppercase tracking-[0.4em] text-muted"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.5 }}
          >
            Learn &middot; Build &middot; Grow
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
