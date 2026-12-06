import { useState } from 'react'
import { formatearPrecioApi } from '../../api/productos'
import type { ProductoApi } from '../../api/productos'
import { usePreferencias } from '../../contextos/contextoPreferencias'

export function TarjetaApi({ producto }: { producto: ProductoApi }) {
  const { t } = usePreferencias()
  const [imagen, setImagen] = useState(producto.thumbnail)

  return (
    <article className="tarjeta-api">
      <div className="tarjeta-api__marco">
        <img
          className="tarjeta-api__imagen"
          src={imagen}
          alt={producto.title}
          loading="lazy"
          onError={() =>
            setImagen(
              `https://picsum.photos/seed/api-${producto.id}/600/400`,
            )
          }
        />
      </div>
      <div className="tarjeta-api__contenido">
        <span className="tarjeta-api__marca">
          {producto.brand ?? t('novedades.marca')}
        </span>
        <h3>{producto.title}</h3>
        <p>{producto.description}</p>
        <div className="tarjeta-api__meta">
          <span className="tarjeta-api__precio">
            {formatearPrecioApi(producto.price)}
          </span>
          <span className="tarjeta-api__rating">
            ★ {producto.rating.toFixed(1)}
          </span>
        </div>
        <span className="tarjeta-api__stock">
          {producto.stock} {t('novedades.stock')}
        </span>
      </div>
    </article>
  )
}
