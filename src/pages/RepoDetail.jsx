import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import Section from '../components/Section.jsx'
import Spinner from '../components/Spinner.jsx'
import ErrorMessage from '../components/ErrorMessage.jsx'
import { useFetch } from '../hooks/useFetch.js'
import { usePageTitle } from '../usePageTitle.js'
import { commitsUrl, repoUrl, shortDate, timeAgo } from '../github.js'
import { projects } from '../data.js'

// /projects/:name: one repository (description, stats, topics, links) plus its last 3 commits.
export default function RepoDetail() {
  const { name } = useParams()
  const navigate = useNavigate()
  const isCuratedWork = projects.some((p) => p.id === name) // old links like /projects/efar now live under /work/:id
  const repoState = useFetch(isCuratedWork ? null : repoUrl(name))
  // The commits request waits until the repo itself loaded: no point asking for commits of a repo that does not exist.
  const commitsState = useFetch(repoState.data ? commitsUrl(name, 3) : null)
  const { data: repo, loading, error } = repoState
  usePageTitle(repo ? repo.name : 'Repository')

  const goBack = () => (window.history.state?.idx > 0 ? navigate(-1) : navigate('/projects'))

  if (isCuratedWork) return <Navigate to={`/work/${name}`} replace />

  if (loading) {
    return (
      <Section id="repo" number="02" label="github" title={name}>
        <Spinner label="Loading repository…" />
      </Section>
    )
  }

  if (error?.status === 404) {
    return (
      <Section id="repo" number="02" label="github" title="Repository not found">
        <p>There is no public repository called "{name}".</p>
        <p>
          <Link to="/projects">Back to all projects</Link>
        </p>
      </Section>
    )
  }

  if (error) {
    return (
      <Section id="repo" number="02" label="github" title={name}>
        <ErrorMessage message={error.message} onRetry={repoState.refetch} />
        <p>
          <Link to="/projects">Back to all projects</Link>
        </p>
      </Section>
    )
  }

  const stats = [
    ['Stars', repo.stargazers_count],
    ['Forks', repo.forks_count],
    ['Watchers', repo.subscribers_count ?? repo.watchers_count],
    ['Open issues', repo.open_issues_count],
  ]

  return (
    <Section id="repo" number="02" label="github" title={repo.name}>
      <button type="button" className="button ghost" onClick={goBack}>
        ← Back
      </button>

      <p className="lead">{repo.description || 'This repository has no description yet.'}</p>

      <dl className="facts">
        {stats.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
        <div>
          <dt>Language</dt>
          <dd>{repo.language ?? 'Not detected'}</dd>
        </div>
        <div>
          <dt>Last updated</dt>
          <dd>{timeAgo(repo.updated_at)}</dd>
        </div>
      </dl>

      {repo.topics?.length > 0 && (
        <ul className="chips" aria-label="Topics">
          {repo.topics.map((topic) => (
            <li key={topic} className="chip">
              {topic}
            </li>
          ))}
        </ul>
      )}

      <p className="actions">
        <a className="button" href={repo.html_url} target="_blank" rel="noopener noreferrer">
          View on GitHub<span className="sr-only"> (opens in a new tab)</span>
        </a>
        {repo.homepage && (
          <a className="button ghost" href={repo.homepage} target="_blank" rel="noopener noreferrer">
            Live demo<span className="sr-only"> (opens in a new tab)</span>
          </a>
        )}
      </p>

      <h3>Last 3 commits</h3>
      {commitsState.loading && <Spinner label="Loading commits…" />}
      {commitsState.error && <ErrorMessage message={commitsState.error.message} onRetry={commitsState.refetch} />}
      {commitsState.data && commitsState.data.length === 0 && <p className="muted">No commits to show.</p>}
      {commitsState.data && commitsState.data.length > 0 && (
        <ol className="commits">
          {commitsState.data.map((c) => (
            <li key={c.sha}>
              <a href={c.html_url} target="_blank" rel="noopener noreferrer">
                <code>{c.sha.slice(0, 7)}</code>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>{' '}
              {c.commit.message.split('\n')[0]}
              <br />
              <span className="muted small">
                {c.commit.author?.name ?? 'Unknown author'} · {shortDate(c.commit.author?.date)}
              </span>
            </li>
          ))}
        </ol>
      )}
    </Section>
  )
}
