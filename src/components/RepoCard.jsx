import { Link } from 'react-router-dom'
import { timeAgo } from '../github.js'

// One GitHub repository: name, description, language badge, stars, forks, topics, and links to the detail page,
// the repository itself (html_url) and the live demo (homepage) when there is one.
export default function RepoCard({ repo }) {
  return (
    <li className="card">
      <p className="meta">
        {repo.language ? <span className="badge">{repo.language}</span> : <span className="muted small">No language detected</span>}
        {repo.fork && <span className="badge ghost-badge">Fork</span>}
      </p>
      <h3>
        <Link className="card-link" to={`/projects/${repo.name}`}>
          {repo.name}
        </Link>
      </h3>
      <p className={repo.description ? undefined : 'muted'}>{repo.description || 'No description yet.'}</p>

      <p className="stats-line">
        <span title="Stars">
          <span aria-hidden="true">★</span> {repo.stargazers_count}
          <span className="sr-only"> stars</span>
        </span>
        <span title="Forks">
          <span aria-hidden="true">⑂</span> {repo.forks_count}
          <span className="sr-only"> forks</span>
        </span>
        <span className="muted small">Updated {timeAgo(repo.updated_at)}</span>
      </p>

      {repo.topics?.length > 0 && (
        <ul className="chips small-chips" aria-label="Topics">
          {repo.topics.map((topic) => (
            <li key={topic} className="chip">
              {topic}
            </li>
          ))}
        </ul>
      )}

      <p className="links repo-links">
        <Link to={`/projects/${repo.name}`}>
          Details<span className="sr-only"> for {repo.name}</span>
        </Link>
        <a href={repo.html_url} target="_blank" rel="noopener noreferrer">
          GitHub<span className="sr-only"> repository {repo.name} (opens in a new tab)</span>
        </a>
        {repo.homepage && (
          <a href={repo.homepage} target="_blank" rel="noopener noreferrer">
            Live demo<span className="sr-only"> of {repo.name} (opens in a new tab)</span>
          </a>
        )}
      </p>
    </li>
  )
}
