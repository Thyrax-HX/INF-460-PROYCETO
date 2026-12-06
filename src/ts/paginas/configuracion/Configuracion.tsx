import { useState } from 'react'
import { SelectorTema } from '../../componentes/slector-tema'

export function Configuracion() {
  const [notificaciones, setNotificaciones] = useState(true)
  const [promociones, setPromociones] = useState(false)
  const [guardado, setGuardado] = useState(false)

  return (
    <div className="pagina">
      <header className="pagina__encabezado">
        <h1>Configuración</h1>
        <p>Personaliza la apariencia y tus preferencias de la tienda.</p>
      </header>

      <section className="seccion configuracion-bloque configuracion-bloque--tema">
        <div>
          <h2>Tema de la interfaz</h2>
          <p>
            Elige el tema que prefieras. Se aplica al instante y se guarda en tu
            dispositivo.
          </p>
        </div>
        <SelectorTema />
      </section>

      <section className="seccion configuracion-bloque">
        <h2>Preferencias</h2>
        <label className="interruptor">
          <input
            type="checkbox"
            checked={notificaciones}
            onChange={(evento) => {
              setNotificaciones(evento.target.checked)
              setGuardado(false)
            }}
          />
          <span>Recibir notificaciones de pedidos</span>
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
          <span>Recibir promociones por correo</span>
        </label>
        <button
          type="button"
          className="boton boton--primario"
          onClick={() => setGuardado(true)}
        >
          Guardar preferencias
        </button>
        {guardado && (
          <p className="formulario__exito" role="status">
            Preferencias guardadas.
          </p>
        )}
      </section>
    </div>
  )
}
