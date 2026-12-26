import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import { App } from './App'
import './index.css'
import { preload } from './pages'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)

// Fetch a page as soon as someone reaches for its link.
for (const event of ['pointerover', 'focusin', 'touchstart'] as const)
  document.addEventListener(event, (e) => {
    const link = e.target instanceof Element && e.target.closest<HTMLAnchorElement>('a[href]')
    if (link && link.origin === location.origin) preload(link.pathname).catch(() => {})
  }, { passive: true })

await preload(location.pathname).catch(() => {})

// Built pages arrive as finished HTML. The 404 page can appear at any address, and the dev server sends none.
if (root.firstElementChild && !document.querySelector('meta[name="page"][content="404"]')) hydrateRoot(root, app)
else createRoot(root).render(app)
