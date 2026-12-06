import { createContext, useContext } from 'react'

export type Tema = 'claro' | 'oscuro' | 'neon'

export type ContextoTemaValor = {
  tema: Tema
  cambiarTema: (tema: Tema) => void
}

export const TemaContexto = createContext<ContextoTemaValor | null>(null)

export const TEMAS_DISPONIBLES: { valor: Tema; etiqueta: string }[] = [
  { valor: 'claro', etiqueta: 'Claro' },
  { valor: 'oscuro', etiqueta: 'Oscuro' },
  { valor: 'neon', etiqueta: 'Neón' },
]

export function useTema(): ContextoTemaValor {
  const contexto = useContext(TemaContexto)
  if (!contexto) {
    throw new Error('useTema debe usarse dentro de <ProveedorTema>.')
  }
  return contexto
}
