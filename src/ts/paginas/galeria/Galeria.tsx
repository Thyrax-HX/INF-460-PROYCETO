import { TarjetaGaleria } from '../../componentes/tarjeta-galeria'
import { usePreferencias } from '../../contextos/contextoPreferencias'
import { ITEMS_GALERIA } from '../../datos/galeria'

export function Galeria() {
  const { t } = usePreferencias()

  return (
    <div className="pagina">
      <header className="pagina__encabezado">
        <h1>{t('galeria.titulo')}</h1>
        <p>{t('galeria.descripcion')}</p>
      </header>

      <section className="galeria" aria-label={t('a11y.galeria')}>
        {ITEMS_GALERIA.map((item) => (
          <TarjetaGaleria key={item.id} item={item} />
        ))}
      </section>
    </div>
  )
}
