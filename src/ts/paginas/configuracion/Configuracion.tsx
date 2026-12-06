import { useState } from 'react'
import { SelectorIdioma } from '../../componentes/selector-idioma'
import { SelectorTamano } from '../../componentes/selector-tamano'
import { SelectorTipografia } from '../../componentes/selector-tipografia'
import { SelectorTema } from '../../componentes/slector-tema'
import { usePreferencias } from '../../contextos/contextoPreferencias'

export function Configuracion() {
  const { t } = usePreferencias()
  const [notificaciones, setNotificaciones] = useState(true)
  const [promociones, setPromociones] = useState(false)
  const [guardado, setGuardado] = useState(false)

  return (
    <div className="pagina">
      <header className="pagina__encabezado">
        <h1>{t('config.titulo')}</h1>
        <p>{t('config.descripcion')}</p>
      </header>

      <section className="seccion">
        <div>
          <h2>{t('config.apariencia')}</h2>
          <p className="texto-largo">{t('config.aparienciaDesc')}</p>
        </div>

        <div className="configuracion-rejilla">
          <article className="configuracion-bloque">
            <h3>{t('config.tema')}</h3>
            <p>{t('config.temaDesc')}</p>
            <SelectorTema />
          </article>

          <article className="configuracion-bloque">
            <h3>{t('config.idioma')}</h3>
            <p>{t('config.idiomaDesc')}</p>
            <SelectorIdioma />
          </article>

          <article className="configuracion-bloque">
            <h3>{t('config.tipografia')}</h3>
            <p>{t('config.tipografiaDesc')}</p>
            <SelectorTipografia />
          </article>

          <article className="configuracion-bloque">
            <h3>{t('config.tamano')}</h3>
            <p>{t('config.tamanoDesc')}</p>
            <SelectorTamano />
          </article>
        </div>
      </section>

      <section className="seccion configuracion-bloque">
        <h2>{t('config.preferencias')}</h2>
        <label className="interruptor">
          <input
            type="checkbox"
            checked={notificaciones}
            onChange={(evento) => {
              setNotificaciones(evento.target.checked)
              setGuardado(false)
            }}
          />
          <span>{t('config.notificaciones')}</span>
        </label>
        <label className="interruptor">
          <input
            type="checkbox"
            checked={promociones}
            onChange={(evento) => {
              setPromociones(evento.target.checked)
              setGuardado(false)
            }}
          />
          <span>{t('config.promociones')}</span>
        </label>
        <button
          type="button"
          className="boton boton--primario"
          onClick={() => setGuardado(true)}
        >
          {t('config.guardar')}
        </button>
        {guardado && (
          <p className="formulario__exito" role="status">
            {t('config.guardado')}
          </p>
        )}
      </section>
    </div>
  )
}
