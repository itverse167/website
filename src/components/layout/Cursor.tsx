import { useEffect, useRef } from 'react'

/** Custom glowing-dot cursor, desktop-only (hidden via CSS on touch/mobile). */
export default function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const dot = dotRef.current
    if (!dot) return

    function move(e: MouseEvent) {
      dot!.style.left = `${e.clientX}px`
      dot!.style.top = `${e.clientY}px`
    }

    function isInteractive(el: EventTarget | null) {
      if (!(el instanceof Element)) return false
      return !!el.closest('a, button, [role="button"], input, textarea, .cursor-hover')
    }

    function over(e: MouseEvent) {
      dot!.classList.toggle('hovering', isInteractive(e.target))
    }

    window.addEventListener('mousemove', move)
    window.addEventListener('mouseover', over)
    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mouseover', over)
    }
  }, [])

  return <div ref={dotRef} className="cursor-dot" aria-hidden />
}
