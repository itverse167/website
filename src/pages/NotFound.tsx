import { Link } from 'react-router-dom'
import { Home } from 'lucide-react'

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
      <span className="font-display text-7xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
        404
      </span>
      <h1 className="mt-4 font-display text-2xl font-semibold text-ink">This page doesn't exist in the ecosystem yet.</h1>
      <p className="mt-3 max-w-sm text-muted">The page you're looking for may have moved, or hasn't been built yet.</p>
      <Link to="/" className="btn-primary cursor-hover mt-8">
        <Home size={16} /> Back to Home
      </Link>
    </section>
  )
}
