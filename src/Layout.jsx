import { useEffect, useRef } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { useTheme } from './useTheme.js'

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
  { to: '/work', label: 'Work' },
  { to: '/contact', label: 'Contact' },
]

export default function Layout() {
  const [theme, toggleTheme] = useTheme()
  const { pathname } = useLocation()
  const mainRef = useRef(null)
  const firstRender = useRef(true)

  // New "page" without a reload: scroll back to the top and move focus into the content for keyboard/screen reader users.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false
      return
    }
    window.scrollTo(0, 0)
    mainRef.current?.focus()
  }, [pathname])

  const dark = theme === 'dark'

  return (
    <>
      <a className="skip" href="#main-content">
        Skip to main content
      </a>
      <header className="site-header">
        <NavLink className="brand" to="/" end>
          Jas
        </NavLink>
        <nav aria-label="Primary">
          <ul>
            {links.map((link) => (
              <li key={link.to}>
                {/* NavLink adds aria-current="page" and the "active" class on the current page */}
                <NavLink to={link.to} end={link.end} className={({ isActive }) => (isActive ? 'active' : undefined)}>
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <button type="button" className="pill" aria-pressed={dark} onClick={toggleTheme}>
          {dark ? '☀️ Light mode' : '🌙 Dark mode'}
        </button>
      </header>
      <main id="main-content" tabIndex={-1} ref={mainRef}>
        <Outlet />
      </main>
      <footer className="site-footer">
        <p>© 2026 Jasper Teo Kheng Cher · K0126002 Web Programming · Gachon University · Built with React, Vite and React Router</p>
      </footer>
    </>
  )
}
