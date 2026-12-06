import { useMemo, useState } from 'react'
import { TarjetaCelular } from '../../componentes/tarjeta-celular'
import { usePreferencias } from '../../contextos/contextoPreferencias'
import { CELULARES } from '../../datos/celulares'

const MARCAS = [...new Set(CELULARES.map((celular) => celular.marca))]

type Orden = 'relevancia' | 'menor' | 'mayor'

export function Catalogo() {
  const { t } = usePreferencias()
  const [marca, setMarca] = useState('todas')
  const [busqueda, setBusqueda] = useState('')
  const [orden, setOrden] = useState<Orden>('relevancia')

  const celulares = useMemo(() => {
    const termino = busqueda.trim().toLowerCase()
    const filtrados = CELULARES.filter((celular) => {
      const coincideMarca = marca === 'todas' || celular.marca === marca
      const coincideBusqueda =
        termino === '' ||
        celular.modelo.toLowerCase().includes(termino) ||
        celular.marca.toLowerCase().includes(termino)
      return coincideMarca && coincideBusqueda
    })

    if (orden === 'menor') {
      return [...filtrados].sort((a, b) => a.precio - b.precio)
    }
    if (orden === 'mayor') {
      return [...filtrados].sort((a, b) => b.precio - a.precio)
    }
    return filtrados
  }, [marca, busqueda, orden])

  return (
    <div className="pagina">
      <header className="pagina__encabezado">
        <h1>{t('catalogo.titulo')}</h1>
        <p>{t('catalogo.descripcion')}</p>
      </header>

      <div className="catalogo__controles">
        <label className="catalogo__buscador">
          <span className="catalogo__etiqueta">{t('catalogo.buscar')}</span>
          <input
            type="search"
            value={busqueda}
            placeholder={t('catalogo.buscar')}
            onChange={(evento) => setBusqueda(evento.target.value)}
          />
        </label>

        <label className="catalogo__orden">
          <span className="catalogo__etiqueta">{t('catalogo.ordenar')}</span>
          <select
            value={orden}
            aria-label={t('a11y.ordenar')}
            onChange={(evento) => setOrden(evento.target.value as Orden)}
          >
            <option value="relevancia">{t('catalogo.ordenRelevancia')}</option>
            <option value="menor">{t('catalogo.ordenMenor')}</option>
            <option value="mayor">{t('catalogo.ordenMayor')}</option>
          </select>
        </label>
      </div>

      <div
        className="filtros"
        role="group"
        aria-label={t('a11y.filtrarMarca')}
      >
        {['todas', ...MARCAS].map((opcion) => {
          const activa = marca === opcion
          return (
            <button
              key={opcion}
              type="button"
              className={
                activa
                  ? 'filtros__opcion filtros__opcion--activa'
                  : 'filtros__opcion'
              }
              aria-pressed={activa}
              onClick={() => setMarca(opcion)}
            >
              {opcion === 'todas' ? t('catalogo.todas') : opcion}
            </button>
          )
        })}
      </div>

      {celulares.length > 0 ? (
        <div className="rejilla-celulares">
          {celulares.map((celular) => (
            <TarjetaCelular key={celular.id} celular={celular} />
          ))}
        </div>
      ) : (
        <p className="catalogo__vacio" role="status">
          {t('catalogo.sinResultados')}
        </p>
      )}
    </div>
  )
}
