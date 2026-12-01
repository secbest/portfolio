import { useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import Section from '../components/Section.jsx'
import RepoCard from '../components/RepoCard.jsx'
import Spinner from '../components/Spinner.jsx'
import ErrorMessage from '../components/ErrorMessage.jsx'
import { useFetch } from '../hooks/useFetch.js'
import { usePageTitle } from '../usePageTitle.js'
import { GITHUB_USERNAME, reposUrl } from '../github.js'

const SORTS = {
  updated: { label: 'Recently updated', compare: (a, b) => new Date(b.updated_at) - new Date(a.updated_at) },
  name: { label: 'Name A to Z', compare: (a, b) => a.name.localeCompare(b.name) },
  stars: { label: 'Most stars', compare: (a, b) => b.stargazers_count - a.stargazers_count || a.name.localeCompare(b.name) },
}

// Projects page: my real repositories, fetched from the GitHub API with useFetch.
// Filters live in the URL (?lang=CSS&q=web&sort=name) so a filtered view can be shared.
export default function Projects() {
  usePageTitle('Projects')
  const { data: repos, loading, error, refetch } = useFetch(reposUrl())
  const [params, setParams] = useSearchParams()
  const lang = params.get('lang') ?? 'All'
  const query = params.get('q') ?? ''
  const sort = SORTS[params.get('sort')] ? params.get('sort') : 'updated'

  function update(key, value, fallback) {
    const next = new URLSearchParams(params)
    if (!value || value === fallback) next.delete(key)
    else next.set(key, value)
    setParams(next, { replace: true })
  }

  // Language buttons are built from the data itself, with a count each: All | JavaScript (5) | CSS (3) ...
  const languages = useMemo(() => {
    const counts = new Map()
    ;(repos ?? []).forEach((r) => r.language && counts.set(r.language, (counts.get(r.language) ?? 0) + 1))
    return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
  }, [repos])

  const visible = (repos ?? [])
    .filter((r) => lang === 'All' || r.language === lang) // the .filter from the challenge
    .filter((r) => `${r.name} ${r.description ?? ''}`.toLowerCase().includes(query.toLowerCase()))
    .sort(SORTS[sort].compare)

  return (
    <Section id="projects" number="02" label="github" title="Projects">
      <p className="lead">
        Live from the GitHub API: every public repository on <a href={`https://github.com/${GITHUB_USERNAME}`}>github.com/{GITHUB_USERNAME}</a>.
        Hand-picked internship, industry and course work is on the <Link to="/work">Work</Link> page.
      </p>

      {loading && <Spinner label="Loading repositories from GitHub…" />}
      {error && <ErrorMessage message={error.message} onRetry={refetch} />}

      {repos && (
        <>
          <div className="filters" role="group" aria-label="Filter by language">
            <button type="button" className="pill" aria-pressed={lang === 'All'} onClick={() => update('lang', 'All', 'All')}>
              All ({repos.length})
            </button>
            {languages.map(([name, count]) => (
              <button key={name} type="button" className="pill" aria-pressed={lang === name} onClick={() => update('lang', name, 'All')}>
                {name} ({count})
              </button>
            ))}
          </div>

          <div className="tools">
            <label className="field inline-field">
              Search
              <input type="search" value={query} onChange={(e) => update('q', e.target.value, '')} placeholder="Name or description" />
            </label>
            <label className="field inline-field">
              Sort
              <select value={sort} onChange={(e) => update('sort', e.target.value, 'updated')}>
                {Object.entries(SORTS).map(([key, s]) => (
                  <option key={key} value={key}>
                    {s.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <p className="muted small" role="status">
            Showing {visible.length} of {repos.length} repositories
          </p>
          {visible.length === 0 ? (
            <p>No repositories match these filters.</p>
          ) : (
            <ul className="cards">
              {visible.map((repo) => (
                <RepoCard key={repo.id} repo={repo} />
              ))}
            </ul>
          )}
        </>
      )}
    </Section>
  )
}
