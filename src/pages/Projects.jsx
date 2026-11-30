import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import Section from '../components/Section.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import { usePageTitle } from '../usePageTitle.js'
import { projects } from '../data.js'

function FilterBar({ categories, selected, onSelect }) {
  return (
    <div className="filters" role="group" aria-label="Filter by category">
      {categories.map((category) => (
        <button
          key={category}
          type="button"
          className="pill"
          aria-pressed={category === selected}
          onClick={() => onSelect(category)}
        >
          {category}
        </button>
      ))}
    </div>
  )
}

// The filters live in the URL (?category=Course&tech=React) so a filtered view can be bookmarked or shared.
export default function Projects() {
  usePageTitle('Projects')
  const [params, setParams] = useSearchParams()
  const category = params.get('category') ?? 'All'
  const tech = params.get('tech') ?? 'All'

  const categories = useMemo(() => ['All', ...new Set(projects.map((p) => p.category))], [])
  const technologies = useMemo(() => [...new Set(projects.flatMap((p) => p.tags))].sort((a, b) => a.localeCompare(b)), [])

  function update(key, value) {
    const next = new URLSearchParams(params)
    if (value === 'All') next.delete(key)
    else next.set(key, value)
    setParams(next, { replace: true })
  }

  const visible = projects
    .filter((p) => category === 'All' || p.category === category)
    .filter((p) => tech === 'All' || p.tags.includes(tech))

  return (
    <Section id="projects" number="02" label="work" title="Projects">
      <FilterBar categories={categories} selected={category} onSelect={(value) => update('category', value)} />
      <div className="field inline-field">
        <label htmlFor="tech-filter">Technology</label>
        <select id="tech-filter" value={tech} onChange={(e) => update('tech', e.target.value)}>
          <option value="All">All technologies</option>
          {technologies.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
      </div>
      <p className="muted small" role="status">
        Showing {visible.length} {visible.length === 1 ? 'project' : 'projects'}
      </p>
      {visible.length === 0 ? (
        <p>No projects match both filters. Try another combination.</p>
      ) : (
        <ul className="cards">
          {visible.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </ul>
      )}
    </Section>
  )
}
