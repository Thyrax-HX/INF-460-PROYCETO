import { TarjetaCelular } from '../../componentes/tarjeta-celular'
import { usePreferencias } from '../../contextos/contextoPreferencias'
import { CELULARES, formatearPrecio } from '../../datos/celulares'

export function Ofertas() {
  const { t } = usePreferencias()
  const ofertas = CELULARES.filter(
    (celular) => celular.precioAnterior !== undefined,
  )

  const ahorroTotal = ofertas.reduce(
    (total, celular) =>
      total + ((celular.precioAnterior ?? 0) - celular.precio),
    0,
  )

  return (
    <div className="pagina">
      <header className="pagina__encabezado">
        <h1>{t('ofertas.titulo')}</h1>
        <p>{t('ofertas.descripcion')}</p>
      </header>

      <div className="banner-ofertas">
        <strong>
          {t('ofertas.ahorro', { valor: formatearPrecio(ahorroTotal) })}
        </strong>
        <span>{t('ofertas.seleccion')}</span>
      </div>

      <div className="rejilla-celulares">
        {ofertas.map((celular) => (
          <TarjetaCelular key={celular.id} celular={celular} />
        ))}
      </div>
    </div>
  )
}
