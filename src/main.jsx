import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import Career from './Career'
import './styles.css'

const isCareersPage = window.location.pathname.replace(/\/$/, '') === '/career'

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {isCareersPage ? <Career /> : <App />}
  </React.StrictMode>
)