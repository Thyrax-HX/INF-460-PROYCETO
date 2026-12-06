import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { TemaContexto } from './contextoTema'
import type { Tema } from './contextoTema'

const CLAVE_ALMACENAMIENTO = 'hexamobile-tema'
const TEMA_PREDETERMINADO: Tema = 'claro'

function obtenerTemaGuardado(): Tema {
  const guardado = localStorage.getItem(CLAVE_ALMACENAMIENTO)
  if (guardado === 'claro' || guardado === 'oscuro' || guardado === 'neon') {
    return guardado
  }
  return TEMA_PREDETERMINADO
}

export function ProveedorTema({ children }: { children: ReactNode }) {
  const [tema, setTema] = useState<Tema>(obtenerTemaGuardado)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', tema)
    localStorage.setItem(CLAVE_ALMACENAMIENTO, tema)
  }, [tema])

  return (
    <TemaContexto.Provider value={{ tema, cambiarTema: setTema }}>
      {children}
    </TemaContexto.Provider>
  )
}
