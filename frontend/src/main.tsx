import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './i18n'
import '@fontsource-variable/dm-sans'
import '@fontsource-variable/manrope'
import '@fontsource-variable/noto-sans-sc'
import './styles.css'
// Removed Vite default index.css to prevent layout overrides
import './custom.css'
import './green-theme.css'
import './custom-green.css'
import './styles/dark-theme.css'
import 'bootstrap-icons/font/bootstrap-icons.css'
import App from './App.tsx'

// Bootstrap JS for components like navbar collapse
import 'bootstrap/dist/js/bootstrap.bundle.min.js'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
