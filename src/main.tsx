import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import { App } from './App'
import './index.css'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)

// Built pages arrive as finished HTML. The 404 page can appear at any address, and the dev server sends none.
if (root.firstElementChild && !document.querySelector('meta[name="page"][content="404"]')) hydrateRoot(root, app)
else createRoot(root).render(app)
