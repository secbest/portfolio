import { Link, useNavigate, useParams } from 'react-router-dom'
import Section from '../components/Section.jsx'
import { usePageTitle } from '../usePageTitle.js'
import { projects } from '../data.js'

export default function ProjectDetail() {
  const { id } = useParams() // reads :id from /projects/:id (always a string)
  const navigate = useNavigate()
  const index = projects.findIndex((p) => p.id === id)
  const project = projects[index]
  usePageTitle(project ? project.title : 'Project not found')

  // Back = the browser's previous page. If this page was opened directly there is nothing to go back to, so use the list.
  const goBack = () => (window.history.state?.idx > 0 ? navigate(-1) : navigate('/projects'))

  if (!project) {
    return (
      <Section id="project" number="02" label="work" title="Project not found">
        <p>There is no project called "{id}".</p>
        <p>
          <Link to="/projects">Back to all projects</Link>
        </p>
      </Section>
    )
  }

  const previous = projects[index - 1]
  const next = projects[index + 1]

  return (
    <Section id="project" number="02" label={`${project.category} · ${project.year}`} title={project.title}>
      <button type="button" className="button ghost" onClick={goBack}>
        ← Back
      </button>
      <p className="lead">{project.description}</p>

      <h3>Highlights</h3>
      <ul>
        {project.highlights.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      <h3>Built with</h3>
      <ul className="chips" aria-label="Technologies">
        {project.tags.map((tag) => (
          <li key={tag} className="chip">
            {tag}
          </li>
        ))}
      </ul>

      {project.href && (
        <p className="actions">
          <a className="button" href={project.href} target="_blank" rel="noopener noreferrer">
            {project.linkLabel}
            <span className="sr-only"> for {project.title} (opens in a new tab)</span>
          </a>
        </p>
      )}

      <nav className="pager" aria-label="More projects">
        {previous ? <Link to={`/projects/${previous.id}`}>← {previous.title}</Link> : <span />}
        {next ? <Link to={`/projects/${next.id}`}>{next.title} →</Link> : <span />}
      </nav>
    </Section>
  )
}
