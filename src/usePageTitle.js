import { useEffect } from 'react'

// Each route sets its own tab title, because a single-page app never loads a new HTML document.
export function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | Jasper Teo` : 'Jasper Teo Kheng Cher | Portfolio'
  }, [title])
}
