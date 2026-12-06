import { useState } from 'react'

export function Contacto() {
  const [enviado, setEnviado] = useState(false)

  return (
    <div className="pagina">
      <header className="pagina__encabezado">
        <h1>Contacto</h1>
        <p>
          ¿Tienes dudas? Escríbenos y te respondemos en menos de 24 horas.
        </p>
      </header>

      <div className="contacto">
        <section className="contacto__datos">
          <h2>Datos de contacto</h2>
          <ul>
            <li>
              <strong>Teléfono:</strong> +52 55 1234 5678
            </li>
            <li>
              <strong>Correo:</strong> hola@hexamobile.mx
            </li>
            <li>
              <strong>Dirección:</strong> Av. Tecnología 123, Ciudad de México
            </li>
            <li>
              <strong>Horario:</strong> Lunes a sábado, 9:00 a 19:00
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
            Nombre
            <input type="text" name="nombre" required />
          </label>
          <label>
            Correo electrónico
            <input type="email" name="correo" required />
          </label>
          <label>
            Mensaje
            <textarea name="mensaje" rows={4} required />
          </label>
          <button type="submit" className="boton boton--primario">
            Enviar mensaje
          </button>
          {enviado && (
            <p className="formulario__exito" role="status">
              ¡Gracias! Hemos recibido tu mensaje.
            </p>
          )}
        </form>
      </div>
    </div>
  )
}
