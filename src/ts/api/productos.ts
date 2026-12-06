export type ProductoApi = {
  id: number
  title: string
  description: string
  price: number
  rating: number
  brand?: string
  stock: number
  thumbnail: string
  images: string[]
}

type RespuestaProductos = {
  products: ProductoApi[]
  total: number
}

const URL_PRODUCTOS =
  'https://dummyjson.com/products/category/smartphones?limit=12'

const formatoUsd = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
})

export function formatearPrecioApi(valor: number): string {
  return formatoUsd.format(valor)
}

export async function obtenerSmartphones(
  signal?: AbortSignal,
): Promise<ProductoApi[]> {
  const respuesta = await fetch(URL_PRODUCTOS, { signal })
  if (!respuesta.ok) {
    throw new Error(`Error ${respuesta.status} al consultar la API`)
  }
  const datos = (await respuesta.json()) as RespuestaProductos
  return datos.products
}
