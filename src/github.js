// GitHub API addresses and small formatting helpers. The username lives here, in one place.
export const GITHUB_USERNAME = 'secbest'

const API = 'https://api.github.com'

export const userUrl = (username = GITHUB_USERNAME) => `${API}/users/${username}`
export const reposUrl = (username = GITHUB_USERNAME) => `${API}/users/${username}/repos?sort=updated&per_page=100`
export const repoUrl = (name, username = GITHUB_USERNAME) => `${API}/repos/${username}/${encodeURIComponent(name)}`
export const commitsUrl = (name, count = 3, username = GITHUB_USERNAME) => `${repoUrl(name, username)}/commits?per_page=${count}`

const units = [
  ['year', 365 * 24 * 3600],
  ['month', 30 * 24 * 3600],
  ['week', 7 * 24 * 3600],
  ['day', 24 * 3600],
  ['hour', 3600],
  ['minute', 60],
]

// "3 days ago", "2 months ago": easier to read than an ISO timestamp.
export function timeAgo(iso) {
  const seconds = Math.round((new Date(iso).getTime() - Date.now()) / 1000)
  const rtf = new Intl.RelativeTimeFormat('en', { numeric: 'auto' })
  for (const [unit, size] of units) {
    if (Math.abs(seconds) >= size) return rtf.format(Math.round(seconds / size), unit)
  }
  return 'just now'
}

export const shortDate = (iso) => new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
