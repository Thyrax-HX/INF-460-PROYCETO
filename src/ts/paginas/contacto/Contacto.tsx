import { useState } from 'react'
import { MapaUbicacion } from '../../componentes/mapa-ubicacion'
import { usePreferencias } from '../../contextos/contextoPreferencias'

export function Contacto() {
  const { t, idioma } = usePreferencias()
  const [enviado, setEnviado] = useState(false)

  const direccion =
    idioma === 'es'
      ? 'Av. Tecnología 123, Ciudad de México'
      : '123 Technology Ave, Mexico City'
  const horario =
    idioma === 'es'
      ? 'Lunes a sábado, 9:00 a 19:00'
      : 'Monday to Saturday, 9:00 to 19:00'

  return (
    <div className="pagina">
      <header className="pagina__encabezado">
        <h1>{t('contacto.titulo')}</h1>
        <p>{t('contacto.descripcion')}</p>
      </header>

      <div className="contacto">
        <section className="contacto__datos">
          <h2>{t('contacto.datos')}</h2>
          <ul>
            <li>
              <strong>{t('contacto.telefono')}:</strong> +52 55 1234 5678
            </li>
            <li>
              <strong>{t('contacto.correo')}:</strong> hola@hexamobile.mx
            </li>
            <li>
              <strong>{t('contacto.direccion')}:</strong> {direccion}
            </li>
            <li>
              <strong>{t('contacto.horario')}:</strong> {horario}
            </li>
          </ul>
        </section>

        <form
          className="formulario"
          onSubmit={(evento) => {
            evento.preventDefault()
            setEnviado(true)
          }}
        >
          <label>
            {t('contacto.nombre')}
            <input type="text" name="nombre" required />
          </label>
          <label>
            {t('contacto.email')}
            <input type="email" name="correo" required />
          </label>
          <label>
            {t('contacto.mensaje')}
            <textarea name="mensaje" rows={4} required />
          </label>
          <button type="submit" className="boton boton--primario">
            {t('contacto.enviar')}
          </button>
          {enviado && (
            <p className="formulario__exito" role="status">
              {t('contacto.exito')}
            </p>
          )}
        </form>
      </div>

      <MapaUbicacion />
    </div>
  )
}
