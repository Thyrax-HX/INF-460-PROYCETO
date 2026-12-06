import { TarjetaCelular } from '../../componentes/tarjeta-celular'
import { CELULARES } from '../../datos/celulares'
import type { Ruta } from '../../navegacion/rutas'

type Props = {
  navegar: (ruta: Ruta) => void
}

export function Inicio({ navegar }: Props) {
  const destacados = CELULARES.slice(0, 3)

  return (
    <div className="pagina">
      <section className="portada">
        <p className="portada__etiqueta">Tecnología que se adapta a ti</p>
        <h1>Los mejores celulares, al mejor precio</h1>
        <p className="portada__descripcion">
          En HexaMobile encuentras los últimos modelos con garantía oficial,
          envíos a todo el país y planes de pago flexibles.
        </p>
        <div className="portada__acciones">
          <button
            type="button"
            className="boton boton--primario"
            onClick={() => navegar('catalogo')}
          >
            Ver catálogo
          </button>
          <button
            type="button"
            className="boton boton--secundario"
            onClick={() => navegar('ofertas')}
          >
            Ofertas del mes
          </button>
        </div>
      </section>

      <section className="seccion">
        <div className="seccion__encabezado">
          <h2>Equipos destacados</h2>
          <button
            type="button"
            className="enlace-boton"
            onClick={() => navegar('catalogo')}
          >
            Ver todos
          </button>
        </div>
        <div className="rejilla-celulares">
          {destacados.map((celular) => (
            <TarjetaCelular key={celular.id} celular={celular} />
          ))}
        </div>
      </section>

      <section className="beneficios">
        <article className="beneficio">
          <h3>Envío gratis</h3>
          <p>En compras mayores a $1,000 MXN.</p>
        </article>
        <article className="beneficio">
          <h3>Garantía oficial</h3>
          <p>Todos nuestros equipos son nuevos y sellados.</p>
        </article>
        <article className="beneficio">
          <h3>Pago seguro</h3>
          <p>Compra protegida y meses sin intereses.</p>
        </article>
      </section>
    </div>
  )
}
