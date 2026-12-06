import { useEffect, useMemo, useState } from 'react'
import { TarjetaCelular } from '../../componentes/tarjeta-celular'
import { usePreferencias } from '../../contextos/contextoPreferencias'
import { CELULARES, formatearPrecio } from '../../datos/celulares'

export function Ofertas() {
  const { t, idioma } = usePreferencias()
  const [busqueda, setBusqueda] = useState('')
  const [marca, setMarca] = useState('todas')
  const [orden, setOrden] = useState('descuento')
  const [soloFavoritos, setSoloFavoritos] = useState(false)
  const [, actualizarFavoritos] = useState(0)
  useEffect(() => {
    const actualizar = () => actualizarFavoritos((valor) => valor + 1)
    window.addEventListener('hexamobile-favoritos-cambio', actualizar)
    return () => window.removeEventListener('hexamobile-favoritos-cambio', actualizar)
  }, [])
  const ofertas = CELULARES.filter(
    (celular) => celular.precioAnterior !== undefined,
  )

  const ahorroTotal = ofertas.reduce(
    (total, celular) =>
      total + ((celular.precioAnterior ?? 0) - celular.precio),
    0,
  )
  const marcas = [...new Set(ofertas.map((celular) => celular.marca))]
  const filtradas = useMemo(() => {
    let resultado = ofertas.filter((celular) =>
      `${celular.marca} ${celular.modelo}`.toLocaleLowerCase().includes(busqueda.toLocaleLowerCase()) &&
      (marca === 'todas' || celular.marca === marca),
    )
    if (soloFavoritos) {
      let favoritos: string[] = []
      try { favoritos = JSON.parse(localStorage.getItem('hexamobile-favoritos') ?? '[]') } catch { favoritos = [] }
      resultado = resultado.filter((celular) => favoritos.includes(celular.id))
    }
    return [...resultado].sort((a, b) => orden === 'precio' ? a.precio - b.precio : orden === 'ahorro' ? ((b.precioAnterior ?? 0) - b.precio) - ((a.precioAnterior ?? 0) - a.precio) : ((b.precioAnterior ?? 0) - b.precio) / (b.precioAnterior ?? 1) - ((a.precioAnterior ?? 0) - a.precio) / (a.precioAnterior ?? 1))
  }, [busqueda, marca, orden, soloFavoritos])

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

      <section className="filtros-ofertas" aria-label={idioma === 'es' ? 'Buscar y filtrar ofertas' : 'Search and filter deals'}>
        <label className="filtros-ofertas__busqueda">{idioma === 'es' ? 'Buscar equipo' : 'Search phones'}<input type="search" value={busqueda} onChange={(e) => setBusqueda(e.target.value)} placeholder={idioma === 'es' ? 'Ej. iPhone, Samsung…' : 'e.g. iPhone, Samsung…'} /></label>
        <label>{idioma === 'es' ? 'Marca' : 'Brand'}<select value={marca} onChange={(e) => setMarca(e.target.value)}><option value="todas">{idioma === 'es' ? 'Todas' : 'All'}</option>{marcas.map((opcion) => <option key={opcion}>{opcion}</option>)}</select></label>
        <label>{idioma === 'es' ? 'Ordenar por' : 'Sort by'}<select value={orden} onChange={(e) => setOrden(e.target.value)}><option value="descuento">{idioma === 'es' ? 'Mayor descuento' : 'Best discount'}</option><option value="ahorro">{idioma === 'es' ? 'Mayor ahorro' : 'Most savings'}</option><option value="precio">{idioma === 'es' ? 'Menor precio' : 'Lowest price'}</option></select></label>
        <button type="button" className={`boton ${soloFavoritos ? 'boton--primario' : 'boton--secundario'}`} aria-pressed={soloFavoritos} onClick={() => setSoloFavoritos(!soloFavoritos)}>♡ {idioma === 'es' ? 'Mis favoritos' : 'Favorites'}</button>
      </section>

      <div className="rejilla-celulares">
        {filtradas.map((celular) => (
          <TarjetaCelular key={celular.id} celular={celular} />
        ))}
      </div>
      {filtradas.length === 0 && <p className="ofertas-vacias" role="status">{idioma === 'es' ? 'No encontramos ofertas. Prueba con otra búsqueda o guarda equipos en favoritos.' : 'No deals found. Try another search or save phones to favorites.'}</p>}
    </div>
  )
}
