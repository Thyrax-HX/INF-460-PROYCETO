import { usePreferencias } from '../../contextos/contextoPreferencias'
import type { Ruta } from '../../navegacion/rutas'

type Props = {
  navegar: (ruta: Ruta) => void
}

export function BannerPrincipal({ navegar }: Props) {
  const { t } = usePreferencias()

  return (
    <section className="banner-principal">
      <div className="banner-principal__contenido">
        <p className="banner-principal__etiqueta">{t('inicio.etiqueta')}</p>
        <h1>{t('inicio.titulo')}</h1>
        <p className="banner-principal__descripcion">
          {t('inicio.descripcion')}
        </p>
        <div className="banner-principal__acciones">
          <button
            type="button"
            className="boton boton--primario"
            onClick={() => navegar('catalogo')}
          >
            {t('inicio.verCatalogo')}
          </button>
          <button
            type="button"
            className="boton boton--secundario"
            onClick={() => navegar('ofertas')}
          >
            {t('inicio.ofertasMes')}
          </button>
        </div>
      </div>
    </section>
  )
}
