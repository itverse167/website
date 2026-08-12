import { Suspense, lazy } from 'react'
import { motion } from 'framer-motion'
import { Wifi, Cloud, Code2, Shield, Sparkles } from 'lucide-react'
import { useIsMobile } from '../../lib/useIsMobile'
import { useReducedMotion } from '../../lib/useReducedMotion'

const HeroScene = lazy(() => import('./HeroScene'))

const badges = [
  { icon: Wifi, top: '6%', left: '48%', delay: 0, color: '#00C6FF' },
  { icon: Cloud, top: '30%', left: '84%', delay: 0.6, color: '#7A3CFF' },
  { icon: Code2, top: '30%', left: '10%', delay: 1.1, color: '#00D4A4' },
  { icon: Shield, top: '68%', left: '86%', delay: 1.6, color: '#FF62D4' },
  { icon: Sparkles, top: '70%', left: '8%', delay: 2.0, color: '#FFD84A' },
]

/** Right-hand hero centerpiece: a real 3D "IT" wordmark orbited by rings, a wireframe globe, and floating discipline badges. */
export default function HeroVisual() {
  const isMobile = useIsMobile()
  const reducedMotion = useReducedMotion()

  return (
    <div className="relative mx-auto aspect-square w-full max-w-[560px]">
      {!reducedMotion && (
        <Suspense
          fallback={
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-mono text-xs uppercase tracking-widest text-muted">Loading scene…</span>
            </div>
          }
        >
          <HeroScene reduced={isMobile} />
        </Suspense>
      )}

      {/* orbital ring backdrop (CSS, sits above canvas for crispness) */}
      <div className="pointer-events-none absolute inset-[10%] rounded-full border border-primary/20 animate-spin-slow" />
      <div className="pointer-events-none absolute inset-[18%] rounded-full border border-secondary/15 animate-spin-reverse" />

      {/* floating discipline badges */}
      {badges.map(({ icon: Icon, top, left, delay, color }, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 + delay * 0.15, duration: 0.6 }}
          className="glass-panel absolute flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl animate-float sm:h-14 sm:w-14"
          style={{ top, left, animationDelay: `${delay}s`, color }}
        >
          <Icon size={20} strokeWidth={1.6} />
        </motion.div>
      ))}
    </div>
  )
}
