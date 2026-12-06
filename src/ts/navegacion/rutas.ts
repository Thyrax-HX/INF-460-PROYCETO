export const RUTAS = [
  { id: 'inicio', etiqueta: 'Inicio' },
  { id: 'catalogo', etiqueta: 'Catálogo' },
  { id: 'ofertas', etiqueta: 'Ofertas' },
  { id: 'nosotros', etiqueta: 'Nosotros' },
  { id: 'contacto', etiqueta: 'Contacto' },
  { id: 'configuracion', etiqueta: 'Configuración' },
] as const

export type Ruta = (typeof RUTAS)[number]['id']

export function esRuta(valor: string): valor is Ruta {
  return RUTAS.some((ruta) => ruta.id === valor)
}
