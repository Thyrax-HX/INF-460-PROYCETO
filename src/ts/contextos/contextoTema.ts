import { createContext, useContext } from 'react'
import type { ClaveTraduccion } from '../i18n/traducciones'

export type Tema = 'claro' | 'oscuro' | 'neon'

export type ContextoTemaValor = {
  tema: Tema
  cambiarTema: (tema: Tema) => void
}

export const TemaContexto = createContext<ContextoTemaValor | null>(null)

export const TEMAS_DISPONIBLES: { valor: Tema; clave: ClaveTraduccion }[] = [
  { valor: 'claro', clave: 'tema.claro' },
  { valor: 'oscuro', clave: 'tema.oscuro' },
  { valor: 'neon', clave: 'tema.neon' },
]

export function useTema(): ContextoTemaValor {
  const contexto = useContext(TemaContexto)
  if (!contexto) {
    throw new Error('useTema debe usarse dentro de <ProveedorTema>.')
  }
  return contexto
}
