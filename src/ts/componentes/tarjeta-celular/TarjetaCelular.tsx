import { useState } from 'react'
import { usePreferencias } from '../../contextos/contextoPreferencias'
import { formatearPrecio } from '../../datos/celulares'
import type { Celular } from '../../datos/celulares'

export function TarjetaCelular({ celular }: { celular: Celular }) {
  const { t } = usePreferencias()
  const [imagen, setImagen] = useState(celular.imagen)
  const [favorito, setFavorito] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('hexamobile-favoritos') ?? '[]').includes(celular.id)
    } catch {
      return false
    }
  })
  const [detalleAbierto, setDetalleAbierto] = useState(false)

  function alternarFavorito() {
    const ids: string[] = (() => {
      try { return JSON.parse(localStorage.getItem('hexamobile-favoritos') ?? '[]') }
      catch { return [] }
    })()
    const actualizados = favorito ? ids.filter((id) => id !== celular.id) : [...new Set([...ids, celular.id])]
    localStorage.setItem('hexamobile-favoritos', JSON.stringify(actualizados))
    setFavorito(!favorito)
    window.dispatchEvent(new Event('hexamobile-favoritos-cambio'))
  }

  return (
    <article className="tarjeta-celular">
      {celular.precioAnterior !== undefined && (
        <span className="etiqueta-oferta">{t('etiqueta.oferta')}</span>
      )}

      <div className="tarjeta-celular__marco">
        <img
          className="tarjeta-celular__imagen"
          src={imagen}
          alt={`${celular.marca} ${celular.modelo}`}
          loading="lazy"
          onError={() =>
            setImagen(`https://picsum.photos/seed/${celular.id}/600/600`)
          }
        />
        <span className="tarjeta-celular__marca">{celular.marca}</span>
        <button type="button" className={`tarjeta-celular__favorito${favorito ? ' tarjeta-celular__favorito--activo' : ''}`} onClick={alternarFavorito} aria-pressed={favorito} aria-label={favorito ? 'Quitar de favoritos' : 'Añadir a favoritos'}>{favorito ? '♥' : '♡'}</button>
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
        <button type="button" className="boton boton--secundario tarjeta-celular__accion" onClick={() => setDetalleAbierto(true)}>Ver detalles</button>
      </div>
      {detalleAbierto && <div className="modal-producto__fondo" role="presentation" onMouseDown={(evento) => { if (evento.target === evento.currentTarget) setDetalleAbierto(false) }}>
        <section className="modal-producto" role="dialog" aria-modal="true" aria-labelledby={`titulo-${celular.id}`}>
          <button type="button" className="modal-producto__cerrar" onClick={() => setDetalleAbierto(false)} aria-label="Cerrar detalles">×</button>
          <img src={imagen} alt={`${celular.marca} ${celular.modelo}`} />
          <div><span className="tarjeta-celular__marca">{celular.marca}</span><h2 id={`titulo-${celular.id}`}>{celular.modelo}</h2><p>{celular.almacenamiento} · Cámara {celular.camara} · Batería {celular.bateria}</p><strong>{formatearPrecio(celular.precio)}</strong>{celular.precioAnterior !== undefined && <p className="modal-producto__ahorro">Ahorras {formatearPrecio(celular.precioAnterior - celular.precio)}</p>}</div>
        </section>
      </div>}
    </article>
  )
}
