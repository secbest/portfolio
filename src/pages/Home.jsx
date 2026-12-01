import { Link } from 'react-router-dom'
import Hero from '../components/Hero.jsx'
import Section from '../components/Section.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import { usePageTitle } from '../usePageTitle.js'
import { codingSince, projects } from '../data.js'

// Three stat callouts, all computed from the data rather than typed in by hand.
function useStats() {
  const technologies = new Set(projects.flatMap((p) => p.tags)).size
  const yearsCoding = new Date().getFullYear() - codingSince
  return [
    { value: projects.length, label: 'Projects built' },
    { value: technologies, label: 'Technologies used' },
    { value: `${yearsCoding}+`, label: 'Years coding' },
  ]
}

export default function Home() {
  usePageTitle('')
  const stats = useStats()

  return (
    <>
      <Hero />
      <section className="stats" aria-label="At a glance">
        <dl>
          {stats.map((stat) => (
            <div key={stat.label} className="stat">
              <dd>{stat.value}</dd>
              <dt>{stat.label}</dt>
            </div>
          ))}
        </dl>
      </section>
      <Section id="featured" number="01" label="featured" title="Latest featured work">
        <ul className="cards">
          {projects.slice(-3).map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </ul>
        <p className="actions">
          <Link to="/work">See all {projects.length} featured projects →</Link>
          <Link to="/projects">Browse my GitHub repositories →</Link>
        </p>
      </Section>
    </>
  )
}
