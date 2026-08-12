import PageHeader from '../components/layout/PageHeader'
import VerseGrid from '../components/verses/VerseGrid'

export default function Programs() {
  return (
    <>
      <PageHeader
        eyebrow="Programs"
        title="Six worlds. One ecosystem."
        subtitle="Each Verse is a learning ecosystem of its own — career paths, skills, certifications, and a mentor where one is confirmed. Click through to explore any of them in depth."
      />
      <section className="pb-28">
        <div className="container-xl">
          <VerseGrid />
        </div>
      </section>
    </>
  )
}
