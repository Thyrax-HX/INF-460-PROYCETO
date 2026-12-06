import { useState } from 'react'
import { TarjetaCelular } from '../../componentes/tarjeta-celular'
import { CELULARES } from '../../datos/celulares'

const MARCAS = ['Todas', ...new Set(CELULARES.map((celular) => celular.marca))]

export function Catalogo() {
  const [marca, setMarca] = useState('Todas')

  const celulares =
    marca === 'Todas'
      ? CELULARES
      : CELULARES.filter((celular) => celular.marca === marca)

  return (
    <div className="pagina">
      <header className="pagina__encabezado">
        <h1>Catálogo</h1>
        <p>
          Explora todos los celulares disponibles. Filtra por marca para
          encontrar tu favorito.
        </p>
      </header>

      <div className="filtros" role="group" aria-label="Filtrar por marca">
        {MARCAS.map((opcion) => (
          <button
            key={opcion}
            type="button"
            className={
              marca === opcion
                ? 'filtros__opcion filtros__opcion--activa'
                : 'filtros__opcion'
            }
            aria-pressed={marca === opcion}
            onClick={() => setMarca(opcion)}
          >
            {opcion}
          </button>
        ))}
      </div>

      <div className="rejilla-celulares">
        {celulares.map((celular) => (
          <TarjetaCelular key={celular.id} celular={celular} />
        ))}
      </div>
    </div>
  )
}
