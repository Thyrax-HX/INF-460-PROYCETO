import { BarraNavegacion } from './componentes/barra-navegacion'
import { IntroBienvenida } from './componentes/intro-bienvenida'
import { PiePagina } from './componentes/pie-pagina'
import { useRuta } from './hooks/useRuta'
import { Configuracion } from './paginas/configuracion/Configuracion'
import { Contacto } from './paginas/contacto/Contacto'
import { Galeria } from './paginas/galeria/Galeria'
import { Inicio } from './paginas/inicio/Inicio'
import { Nosotros } from './paginas/nosotros/Nosotros'
import { Novedades } from './paginas/novedades/Novedades'
import { Ofertas } from './paginas/ofertas/Ofertas'

function App() {
  const { ruta, navegar } = useRuta()

  return (
    <>
      <IntroBienvenida />
      <BarraNavegacion ruta={ruta} navegar={navegar} />

      <main className="contenido-principal">
        {ruta === 'inicio' && <Inicio navegar={navegar} />}
        {ruta === 'ofertas' && <Ofertas />}
        {ruta === 'galeria' && <Galeria />}
        {ruta === 'novedades' && <Novedades />}
        {ruta === 'nosotros' && <Nosotros />}
        {ruta === 'contacto' && <Contacto />}
        {ruta === 'configuracion' && <Configuracion />}
      </main>

      <PiePagina navegar={navegar} />
    </>
  )
}

export default App
