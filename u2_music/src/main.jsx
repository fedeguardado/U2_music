// Punto de entrada: monta la app de React dentro de <div id="root">
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* BrowserRouter habilita las rutas (react-router-dom) en toda la app */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
)
