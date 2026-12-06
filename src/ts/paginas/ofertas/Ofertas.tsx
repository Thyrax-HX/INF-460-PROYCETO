import { TarjetaCelular } from '../../componentes/tarjeta-celular'
import { CELULARES, formatearPrecio } from '../../datos/celulares'

export function Ofertas() {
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
        <h1>Ofertas</h1>
        <p>Descuentos por tiempo limitado en equipos seleccionados.</p>
      </header>

      <div className="banner-ofertas">
        <strong>Hasta {formatearPrecio(ahorroTotal)} de ahorro</strong>
        <span>en la selección de ofertas de este mes.</span>
      </div>

      <div className="rejilla-celulares">
        {ofertas.map((celular) => (
          <TarjetaCelular key={celular.id} celular={celular} />
        ))}
      </div>
    </div>
  )
}
