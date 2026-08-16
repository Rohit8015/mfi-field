import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter, MemoryRouter } from 'react-router-dom'
import './index.css'
import App from './App.jsx'

// __STREAMLIT__ is injected at build time (see vite.config.js). The Streamlit
// bundle renders inside an about:srcdoc iframe where HashRouter throws on
// window.location, so it uses MemoryRouter; every other build uses HashRouter
// (deep-linkable, works from static file hosting).
const streamlit = typeof __STREAMLIT__ !== 'undefined' && __STREAMLIT__
const Router = streamlit ? MemoryRouter : HashRouter

// Mount once the #root element exists. The default (module) build is deferred so
// the DOM is ready, but the Streamlit bundle inlines a classic script in
// <head> that runs before <body> is parsed — so guard on readyState.
function mount() {
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <Router>
        <App />
      </Router>
    </StrictMode>,
  )
}

if (document.getElementById('root')) {
  mount()
} else {
  document.addEventListener('DOMContentLoaded', mount)
}
