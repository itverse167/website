import { useEffect, useState } from 'react'

/** True below the md breakpoint — used to scale back particle/3D complexity on mobile. */
export function useIsMobile(breakpoint = 768): boolean {
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const query = window.matchMedia(`(max-width: ${breakpoint}px)`)
    setIsMobile(query.matches)
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches)
    query.addEventListener('change', handler)
    return () => query.removeEventListener('change', handler)
  }, [breakpoint])

  return isMobile
}
