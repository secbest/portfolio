import { Link, useLocation } from 'react-router-dom'
import Section from '../components/Section.jsx'
import { usePageTitle } from '../usePageTitle.js'

// Rendered by <Route path="*">: only when no other route matches the URL.
export default function NotFound() {
  usePageTitle('Page not found')
  const { pathname } = useLocation()

  return (
    <Section id="not-found" number="404" label="error" title="Page not found">
      <p className="lead">Nothing lives at {pathname}.</p>
      <p className="actions">
        <Link className="button" to="/">
          Go home
        </Link>
        <Link className="button ghost" to="/projects">
          Browse projects
        </Link>
      </p>
    </Section>
  )
}
