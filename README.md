# Portfolio

Personal portfolio of Jasper Teo Kheng Cher, built with React and Vite for K0126002 Web Programming at Gachon University.

Live site: https://secbest.github.io/portfolio/

## React concepts used

- React Router v6 (Week 13 Friday): `BrowserRouter` in `main.jsx`, routes in `App.jsx` (`/`, `/about`, `/projects`, `/projects/:id`, `/contact`, `*` for 404), a shared `Layout` with `NavLink` navigation, `Footer` and `<Outlet />`, `useParams` and `useNavigate(-1)` in `ProjectDetail`, `useSearchParams` for the project filters
- Components and props: `Layout`, `Hero`, `Skills`, `Education`, `ProjectCard`, `ContactForm`, `Section`; pages in `src/pages` (`Home`, `About`, `Projects`, `ProjectDetail`, `Contact`, `NotFound`)
- Project data lives in `src/data.js`, not in JSX
- Controlled form: the Contact page form is React state, validated, and logs to the console on submit
- `children`: `Section` wraps whatever each section shows
- Lists and keys: skills, projects, education and certifications are rendered with `.map()` from `src/data.js`
- State (`useState`): project filter, skill tabs, education dialog, copy-email feedback
- Effects (`useEffect`): typewriter role, active nav link (IntersectionObserver), theme sync
- Custom hook: `useTheme` (dark mode that remembers your choice)
- Conditional rendering: project links, dialog content, "Copied!" message

## Quality

- Semantic HTML with a skip link, native `<dialog>`, keyboard friendly controls
- WCAG AA colour contrast in light and dark themes, respects reduced motion
- Responsive down to phone width
- Lighthouse: Accessibility 100, Best Practices 100, SEO 100 (see `public/evidence/`)

## Run it

```
npm install
npm run dev
```

## Routing on GitHub Pages

Pages has no server-side routing, so opening `/portfolio/projects/efar` directly would 404. The `postbuild` script copies `dist/index.html` to `dist/404.html` (Pages serves that file for unknown paths), so React Router can read the URL and render the right page.

## Deploy

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds the site and publishes it to GitHub Pages.
In the repo, Settings → Pages → Source must be set to **GitHub Actions**.
