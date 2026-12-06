import { usePreferencias } from '../../contextos/contextoPreferencias'
import { formatearPrecio } from '../../datos/celulares'
import type { Celular } from '../../datos/celulares'

export function TarjetaCelular({ celular }: { celular: Celular }) {
  const { t } = usePreferencias()

  return (
    <article className="tarjeta-celular">
      {celular.precioAnterior !== undefined && (
        <span className="etiqueta-oferta">{t('etiqueta.oferta')}</span>
      )}

      <div
        className={`tarjeta-celular__telefono tarjeta-celular__telefono--${celular.color}`}
      >
        <span className="tarjeta-celular__marca">{celular.marca}</span>
      </div>

      <div className="tarjeta-celular__contenido">
        <h3>{celular.modelo}</h3>
        <ul className="tarjeta-celular__specs">
          <li>{celular.almacenamiento}</li>
          <li>{celular.camara}</li>
          <li>{celular.bateria}</li>
        </ul>
        <div className="tarjeta-celular__precios">
          <span className="tarjeta-celular__precio">
            {formatearPrecio(celular.precio)}
          </span>
          {celular.precioAnterior !== undefined && (
            <span className="tarjeta-celular__precio-anterior">
              {formatearPrecio(celular.precioAnterior)}
            </span>
          )}
        </div>
      </div>
    </article>
  )
}
