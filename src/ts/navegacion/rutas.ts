export const RUTAS = [
  { id: 'inicio', etiqueta: 'nav.inicio' },
  { id: 'catalogo', etiqueta: 'nav.catalogo' },
  { id: 'ofertas', etiqueta: 'nav.ofertas' },
  { id: 'galeria', etiqueta: 'nav.galeria' },
  { id: 'novedades', etiqueta: 'nav.novedades' },
  { id: 'nosotros', etiqueta: 'nav.nosotros' },
  { id: 'contacto', etiqueta: 'nav.contacto' },
  { id: 'configuracion', etiqueta: 'nav.configuracion' },
] as const

export type Ruta = (typeof RUTAS)[number]['id']

export function esRuta(valor: string): valor is Ruta {
  return RUTAS.some((ruta) => ruta.id === valor)
}
