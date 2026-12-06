import { useEffect, useRef, useState } from 'react'
import logo from '../../../assets/icon.png'
import { usePreferencias } from '../../contextos/contextoPreferencias'

const DURACION = 2800
const SALIDA = 500

export function IntroBienvenida() {
  const { t } = usePreferencias()
  const [visible, setVisible] = useState(true)
  const [saliendo, setSaliendo] = useState(false)
  const temporizadores = useRef<number[]>([])

  useEffect(() => {
    const reducirMovimiento = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    const duracion = reducirMovimiento ? 1200 : DURACION

    const temporizadorSalida = window.setTimeout(
      () => setSaliendo(true),
      duracion,
    )
    const temporizadorFin = window.setTimeout(
      () => setVisible(false),
      duracion + SALIDA,
    )
    temporizadores.current = [temporizadorSalida, temporizadorFin]

    return () => {
      clearTimeout(temporizadorSalida)
      clearTimeout(temporizadorFin)
    }
  }, [])

  const cerrar = () => {
    temporizadores.current.forEach((temporizador) =>
      clearTimeout(temporizador),
    )
    setSaliendo(true)
    window.setTimeout(() => setVisible(false), SALIDA)
  }

  if (!visible) {
    return null
  }

  return (
    <div
      className={saliendo ? 'intro intro--saliendo' : 'intro'}
      role="dialog"
      aria-modal="true"
      aria-label={t('a11y.intro')}
    >
      <div className="intro__fondo" aria-hidden="true">
        <span className="intro__orbita intro__orbita--1" />
        <span className="intro__orbita intro__orbita--2" />
        <span className="intro__orbita intro__orbita--3" />
      </div>

      <div className="intro__contenido">
        <div className="intro__logo-envoltorio">
          <img className="intro__logo" src={logo} alt="" />
        </div>
        <h1 className="intro__titulo">{t('intro.titulo')}</h1>
        <p className="intro__subtitulo">{t('intro.subtitulo')}</p>
        <div className="intro__barra" aria-hidden="true">
          <span className="intro__progreso" />
        </div>
        <button
          type="button"
          className="boton boton--primario intro__boton"
          onClick={cerrar}
        >
          {t('intro.entrar')}
        </button>
      </div>
    </div>
  )
}
