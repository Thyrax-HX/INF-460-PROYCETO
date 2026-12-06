import { useCallback, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import { traducir } from '../i18n/traducciones'
import type { ClaveTraduccion } from '../i18n/traducciones'
import { PreferenciasContexto } from './contextoPreferencias'
import type { Idioma, TamanoFuente, Tipografia } from './contextoPreferencias'

const CLAVE_IDIOMA = 'hexamobile-idioma'
const CLAVE_TAMANO = 'hexamobile-tamano'
const CLAVE_TIPOGRAFIA = 'hexamobile-tipografia'

const IDIOMA_PREDETERMINADO: Idioma = 'es'
const TAMANO_PREDETERMINADO: TamanoFuente = 'normal'
const TIPOGRAFIA_PREDETERMINADA: Tipografia = 'sistema'

function leerGuardado<T extends string>(
  clave: string,
  valores: readonly T[],
  predeterminado: T,
): T {
  const guardado = localStorage.getItem(clave)
  return valores.includes(guardado as T) ? (guardado as T) : predeterminado
}

export function ProveedorPreferencias({ children }: { children: ReactNode }) {
  const [idioma, setIdioma] = useState<Idioma>(() =>
    leerGuardado(CLAVE_IDIOMA, ['es', 'en'], IDIOMA_PREDETERMINADO),
  )
  const [tamanoFuente, setTamanoFuente] = useState<TamanoFuente>(() =>
    leerGuardado(
      CLAVE_TAMANO,
      ['pequeno', 'medio', 'normal', 'grande', 'extragrande'],
      TAMANO_PREDETERMINADO,
    ),
  )
  const [tipografia, setTipografia] = useState<Tipografia>(() =>
    leerGuardado(
      CLAVE_TIPOGRAFIA,
      ['sistema', 'serif', 'mono', 'redondeada'],
      TIPOGRAFIA_PREDETERMINADA,
    ),
  )

  useEffect(() => {
    document.documentElement.lang = idioma
    localStorage.setItem(CLAVE_IDIOMA, idioma)
  }, [idioma])

  useEffect(() => {
    document.documentElement.setAttribute('data-tamano', tamanoFuente)
    localStorage.setItem(CLAVE_TAMANO, tamanoFuente)
  }, [tamanoFuente])

  useEffect(() => {
    document.documentElement.setAttribute('data-tipografia', tipografia)
    localStorage.setItem(CLAVE_TIPOGRAFIA, tipografia)
  }, [tipografia])

  const t = useCallback(
    (clave: ClaveTraduccion, parametros?: Record<string, string | number>) =>
      traducir(idioma, clave, parametros),
    [idioma],
  )

  const valor = useMemo(
    () => ({
      idioma,
      cambiarIdioma: setIdioma,
      tamanoFuente,
      cambiarTamanoFuente: setTamanoFuente,
      tipografia,
      cambiarTipografia: setTipografia,
      t,
    }),
    [idioma, tamanoFuente, tipografia, t],
  )

  return (
    <PreferenciasContexto.Provider value={valor}>
      {children}
    </PreferenciasContexto.Provider>
  )
}
