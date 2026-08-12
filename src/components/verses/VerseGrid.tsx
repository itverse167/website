import { verses } from '../../data/verses'
import VerseCard from './VerseCard'

/** Just the responsive grid of Verse cards — heading/intro is supplied by the page that renders this. */
export default function VerseGrid() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {verses.map((verse, i) => (
        <VerseCard key={verse.id} verse={verse} index={i} />
      ))}
    </div>
  )
}
