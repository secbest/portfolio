import Section from './Section.jsx'
import Spinner from './Spinner.jsx'
import ErrorMessage from './ErrorMessage.jsx'
import { useFetch } from '../hooks/useFetch.js'
import { userUrl } from '../github.js'
import { profile } from '../data.js'

// About page: my GitHub profile (avatar, name, bio, followers) fetched live from the API.
export default function GitHubProfile() {
  const { data: user, loading, error, refetch } = useFetch(userUrl())

  return (
    <Section id="github-profile" number="02" label="github" title="On GitHub">
      {loading && <Spinner label="Loading my GitHub profile…" />}
      {error && <ErrorMessage message={error.message} onRetry={refetch} />}
      {user && (
        <div className="gh-profile">
          <img className="gh-avatar" src={user.avatar_url} width="96" height="96" alt={`GitHub avatar of ${user.name ?? user.login}`} />
          <div>
            <p className="gh-name">
              {user.name ?? user.login} <span className="muted">@{user.login}</span>
            </p>
            {/* my GitHub bio is empty, so fall back to the tagline from my own profile data */}
            <p>{user.bio || profile.tagline}</p>
            <ul className="gh-counts">
              <li>
                <strong>{user.followers}</strong> followers
              </li>
              <li>
                <strong>{user.following}</strong> following
              </li>
              <li>
                <strong>{user.public_repos}</strong> public repos
              </li>
            </ul>
            <p>
              <a className="button ghost" href={user.html_url} target="_blank" rel="noopener noreferrer">
                View GitHub profile<span className="sr-only"> (opens in a new tab)</span>
              </a>
            </p>
          </div>
        </div>
      )}
    </Section>
  )
}
