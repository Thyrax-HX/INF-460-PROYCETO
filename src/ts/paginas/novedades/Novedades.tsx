import { useEffect, useState } from 'react'
import { obtenerSmartphones } from '../../api/productos'
import type { ProductoApi } from '../../api/productos'
import { TarjetaApi } from '../../componentes/tarjeta-api'
import { usePreferencias } from '../../contextos/contextoPreferencias'

type Estado = 'cargando' | 'error' | 'listo'

export function Novedades() {
  const { t } = usePreferencias()
  const [productos, setProductos] = useState<ProductoApi[]>([])
  const [estado, setEstado] = useState<Estado>('cargando')
  const [recarga, setRecarga] = useState(0)

  const recargar = () => {
    setEstado('cargando')
    setRecarga((valor) => valor + 1)
  }

  useEffect(() => {
    const controlador = new AbortController()

    obtenerSmartphones(controlador.signal)
      .then((datos) => {
        setProductos(datos)
        setEstado('listo')
      })
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === 'AbortError') {
          return
        }
        setEstado('error')
      })

    return () => controlador.abort()
  }, [recarga])

  return (
    <div className="pagina">
      <header className="pagina__encabezado">
        <h1>{t('novedades.titulo')}</h1>
        <p>{t('novedades.descripcion')}</p>
      </header>

      <div className="novedades__barra">
        <span className="novedades__fuente">{t('novedades.fuente')}</span>
        <button
          type="button"
          className="boton boton--secundario"
          onClick={recargar}
          disabled={estado === 'cargando'}
        >
          {estado === 'cargando'
            ? t('comun.cargando')
            : t('novedades.actualizar')}
        </button>
      </div>

      {estado === 'cargando' && (
        <div className="rejilla-api" aria-busy="true">
          {Array.from({ length: 6 }).map((_, indice) => (
            <div className="tarjeta-api tarjeta-api--esqueleto" key={indice}>
              <div className="tarjeta-api__marco tarjeta-api__marco--esqueleto" />
              <div className="tarjeta-api__contenido">
                <span className="esqueleto-linea" />
                <span className="esqueleto-linea esqueleto-linea--corta" />
                <span className="esqueleto-linea" />
              </div>
            </div>
          ))}
        </div>
      )}

      {estado === 'error' && (
        <div className="novedades__error" role="alert">
          <p>{t('novedades.error')}</p>
          <button
            type="button"
            className="boton boton--primario"
            onClick={recargar}
          >
            {t('comun.reintentar')}
          </button>
        </div>
      )}

      {estado === 'listo' && (
        <div className="rejilla-api">
          {productos.map((producto) => (
            <TarjetaApi key={producto.id} producto={producto} />
          ))}
        </div>
      )}
    </div>
  )
}
