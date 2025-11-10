import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { initializeLocalStorage } from './utils/initializeLocalStorage'

// Initialize localStorage with seed data on app startup
initializeLocalStorage()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
