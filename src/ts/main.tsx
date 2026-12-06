import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../css/shared/paleta.css'
import '../css/shared/temas.css'
import '../css/preferencias.css'
import '../css/index.css'
import '../css/barra-navegacion.css'
import '../css/paginas.css'
import '../css/galeria.css'
import '../css/novedades.css'
import '../css/mapa.css'
import '../css/intro.css'
import '../css/animaciones.css'
import { ProveedorTema } from './contextos/ProveedorTema.tsx'
import { ProveedorPreferencias } from './contextos/ProveedorPreferencias.tsx'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ProveedorPreferencias>
      <ProveedorTema>
        <App />
      </ProveedorTema>
    </ProveedorPreferencias>
  </StrictMode>,
)
