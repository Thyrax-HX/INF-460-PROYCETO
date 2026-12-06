import { useEffect, useState } from 'react'
import { esRuta } from '../navegacion/rutas'
import type { Ruta } from '../navegacion/rutas'

const RUTA_INICIAL: Ruta = 'inicio'

function obtenerRutaActual(): Ruta {
  const hash = window.location.hash.replace(/^#\/?/, '')
  return esRuta(hash) ? hash : RUTA_INICIAL
}

export function useRuta() {
  const [ruta, setRuta] = useState<Ruta>(obtenerRutaActual)

  useEffect(() => {
    const alCambiarRuta = () => {
      setRuta(obtenerRutaActual())
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    window.addEventListener('hashchange', alCambiarRuta)
    return () => window.removeEventListener('hashchange', alCambiarRuta)
  }, [])

  const navegar = (destino: Ruta) => {
    if (destino === ruta) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    window.location.hash = `/${destino}`
  }

  return { ruta, navegar }
}
