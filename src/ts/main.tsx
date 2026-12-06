import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../css/shared/paleta.css'
import '../css/shared/temas.css'
import '../css/index.css'
import '../css/barra-navegacion.css'
import '../css/paginas.css'
import { ProveedorTema } from './contextos/ProveedorTema.tsx'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ProveedorTema>
      <App />
    </ProveedorTema>
  </StrictMode>,
)
