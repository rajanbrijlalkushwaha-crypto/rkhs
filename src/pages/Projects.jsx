import { useMemo, useState } from 'react'
import banner from '../assets/gallery/09-pig-loading-wide.jpg'
import { PageHero, SectionTitle, CtaBand } from '../components/ui'
import ProjectTable from '../components/ProjectTable'
import { projectsByYear as projects } from '../data/site'

const filters = ['All', 'Completed', 'Ongoing']

export default function Projects() {
  const [f, setF] = useState('All')
  const list = useMemo(() => (f === 'All' ? projects : projects.filter((p) => p.status === f)), [f])

  return (
    <>
      <PageHero title="Our Projects" crumb="Projects" image={banner} focus="70% 62%" />

      <section className="section">
        <div className="container">
          <SectionTitle
            center
            kicker="Track Record"
            title="Pipelines we have tested"
            text="Mainlines, spurlines, HDD crossings and city gas networks for India's leading energy companies."
          />

          <div className="filter-bar">
            {filters.map((x) => (
              <button key={x} className={f === x ? 'active' : ''} onClick={() => setF(x)}>
                {x}
                <span>{x === 'All' ? projects.length : projects.filter((p) => p.status === x).length}</span>
              </button>
            ))}
          </div>

          <ProjectTable items={list} />
        </div>
      </section>

      <CtaBand />
    </>
  )
}
