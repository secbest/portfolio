import { Link } from 'react-router-dom'

// One project in the grid. The title links to the detail route /projects/:id.
export default function ProjectCard({ project }) {
  return (
    <li className="card">
      <p className="muted small">
        {project.category} · {project.year}
      </p>
      <h3>
        <Link className="card-link" to={`/projects/${project.id}`}>
          {project.title}
        </Link>
      </h3>
      <p>{project.summary}</p>
      <ul className="chips small-chips" aria-label="Technologies">
        {project.tags.map((tag) => (
          <li key={tag} className="chip">
            {tag}
          </li>
        ))}
      </ul>
      <p className="links">
        <Link to={`/projects/${project.id}`}>
          View details<span className="sr-only"> for {project.title}</span> →
        </Link>
      </p>
    </li>
  )
}
