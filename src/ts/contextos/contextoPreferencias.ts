import { createContext, useContext } from 'react'
import type { ClaveTraduccion } from '../i18n/traducciones'

export type Idioma = 'es' | 'en'

export type TamanoFuente = 'pequeno' | 'medio' | 'normal' | 'grande' | 'extragrande'

export type Tipografia = 'sistema' | 'serif' | 'mono' | 'redondeada'

export type PreferenciasContextoValor = {
  idioma: Idioma
  cambiarIdioma: (idioma: Idioma) => void
  tamanoFuente: TamanoFuente
  cambiarTamanoFuente: (tamano: TamanoFuente) => void
  tipografia: Tipografia
  cambiarTipografia: (tipografia: Tipografia) => void
  t: (
    clave: ClaveTraduccion,
    parametros?: Record<string, string | number>,
  ) => string
}

export const PreferenciasContexto =
  createContext<PreferenciasContextoValor | null>(null)

export function usePreferencias(): PreferenciasContextoValor {
  const contexto = useContext(PreferenciasContexto)
  if (!contexto) {
    throw new Error(
      'usePreferencias debe usarse dentro de <ProveedorPreferencias>.',
    )
  }
  return contexto
}
