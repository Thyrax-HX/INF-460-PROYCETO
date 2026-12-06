import { BannerPrincipal } from '../../componentes/banner-principal'
import { TarjetaCelular } from '../../componentes/tarjeta-celular'
import { usePreferencias } from '../../contextos/contextoPreferencias'
import { CELULARES } from '../../datos/celulares'
import type { Ruta } from '../../navegacion/rutas'

type Props = {
  navegar: (ruta: Ruta) => void
}

export function Inicio({ navegar }: Props) {
  const { t } = usePreferencias()
  const destacados = CELULARES.slice(0, 3)

  return (
    <div className="pagina">
      <BannerPrincipal navegar={navegar} />

      <section className="seccion">
        <div className="seccion__encabezado">
          <h2>{t('inicio.destacados')}</h2>
          <button
            type="button"
            className="enlace-boton"
            onClick={() => navegar('galeria')}
          >
            {t('inicio.verGaleria')}
          </button>
        </div>
        <div className="rejilla-celulares">
          {destacados.map((celular) => (
            <TarjetaCelular key={celular.id} celular={celular} />
          ))}
        </div>
      </section>

      <section className="banner-promo">
        <div className="banner-promo__texto">
          <h2>{t('inicio.bannerTitulo')}</h2>
          <p>{t('inicio.bannerTexto')}</p>
        </div>
        <button
          type="button"
          className="boton boton--primario"
          onClick={() => navegar('ofertas')}
        >
          {t('inicio.bannerBoton')}
        </button>
      </section>

      <section className="beneficios">
        <article className="beneficio">
          <h3>{t('inicio.envio')}</h3>
          <p>{t('inicio.envioDesc')}</p>
        </article>
        <article className="beneficio">
          <h3>{t('inicio.garantia')}</h3>
          <p>{t('inicio.garantiaDesc')}</p>
        </article>
        <article className="beneficio">
          <h3>{t('inicio.pago')}</h3>
          <p>{t('inicio.pagoDesc')}</p>
        </article>
      </section>
    </div>
  )
}
