import { useState } from 'react'
import logo from '../../../assets/icon.png'
import { usePreferencias } from '../../contextos/contextoPreferencias'
import { RUTAS } from '../../navegacion/rutas'
import type { Ruta } from '../../navegacion/rutas'
import { SelectorIdioma } from '../selector-idioma'
import { SelectorTema } from '../slector-tema'

type Props = {
  ruta: Ruta
  navegar: (ruta: Ruta) => void
}

export function BarraNavegacion({ ruta, navegar }: Props) {
  const [menuAbierto, setMenuAbierto] = useState(false)
  const { t } = usePreferencias()

  const irA = (destino: Ruta) => {
    navegar(destino)
    setMenuAbierto(false)
  }

  return (
    <header className="barra-navegacion">
      <div className="barra-navegacion__contenido">
        <a
          className="barra-navegacion__marca"
          href="#/inicio"
          aria-label={t('a11y.marca')}
          onClick={(evento) => {
            evento.preventDefault()
            irA('inicio')
          }}
        >
          <img className="barra-navegacion__logo" src={logo} alt="" />
          <span className="barra-navegacion__nombre">HexaMobile</span>
        </a>

        <button
          type="button"
          className="barra-navegacion__alternar"
          aria-expanded={menuAbierto}
          aria-controls="menu-principal"
          aria-label={menuAbierto ? t('a11y.cerrarMenu') : t('a11y.abrirMenu')}
          onClick={() => setMenuAbierto((abierto) => !abierto)}
        >
          <span className="barra-navegacion__linea" />
          <span className="barra-navegacion__linea" />
          <span className="barra-navegacion__linea" />
        </button>

        <nav
          id="menu-principal"
          className={
            menuAbierto
              ? 'barra-navegacion__menu barra-navegacion__menu--abierto'
              : 'barra-navegacion__menu'
          }
          aria-label={t('a11y.navPrincipal')}
        >
          {RUTAS.map(({ id, etiqueta }) => (
            <a
              key={id}
              href={`#/${id}`}
              className={
                ruta === id
                  ? 'barra-navegacion__enlace barra-navegacion__enlace--activo'
                  : 'barra-navegacion__enlace'
              }
              aria-current={ruta === id ? 'page' : undefined}
              onClick={(evento) => {
                evento.preventDefault()
                irA(id)
              }}
            >
              {t(etiqueta)}
            </a>
          ))}

          <div className="barra-navegacion__controles">
            <SelectorIdioma />
            <SelectorTema />
          </div>
        </nav>
      </div>
    </header>
  )
}
