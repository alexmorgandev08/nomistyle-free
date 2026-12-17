import domReady from '@wordpress/dom-ready'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import './tailwind.css'
import '../shared/components/style.css'
import './admin.css'
import App from './App'
import Providers from './Providers'

function mount(root: HTMLElement) {
  createRoot(root).render(
    <StrictMode>
      <Providers>
        <App />
      </Providers>
    </StrictMode>
  )
}

// WordPress prints this script in the footer, after the root, so the app starts at once and does not wait for
// the scripts of other plugins. domReady is the fallback when the script loads earlier.
const root = document.getElementById('nomistyle-root')
if (root) {
  mount(root)
} else {
  domReady(() => {
    const later = document.getElementById('nomistyle-root')
    if (later) mount(later)
  })
}
