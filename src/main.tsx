import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import { LocaleProvider } from './i18n.tsx'
import './index.css'

const root = document.getElementById('root')
if (!root) {
  throw new Error('No se encontró #root')
}

createRoot(root).render(
  <StrictMode>
    <LocaleProvider>
      <App />
    </LocaleProvider>
  </StrictMode>,
)
