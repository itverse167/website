import { Outlet, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from '../navigation/Navbar'
import Footer from '../footer/Footer'
import NoiseOverlay from '../backgrounds/NoiseOverlay'

/** Shared shell for every route: navbar + footer stay mounted, only the page content swaps. */
export default function Layout() {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname])

  return (
    <div className="relative">
      <NoiseOverlay />
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
