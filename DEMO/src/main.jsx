import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import L from 'leaflet'
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png'
import markerIcon from 'leaflet/dist/images/marker-icon.png'
import markerShadow from 'leaflet/dist/images/marker-shadow.png'
import './index.css'
import App from './App.jsx'
import { ensureDemoSession, installMockApi } from './demo/mockApi.js'

// En un sitio estático los iconos por defecto de Leaflet se resuelven contra la
// raíz del dominio. Se importan como assets para que funcionen bajo GitHub Pages.
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
})

// La demo no necesita backend: todas las llamadas a FastAPI se resuelven localmente.
installMockApi()
ensureDemoSession()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
