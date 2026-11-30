// GitHub Pages has no server-side routing: opening /portfolio/projects/jbtc directly would 404.
// Pages serves 404.html for unknown paths, so a copy of index.html there lets React Router handle the URL.
import { copyFileSync } from 'node:fs'

copyFileSync('dist/index.html', 'dist/404.html')
console.log('Created dist/404.html (SPA fallback for GitHub Pages)')
