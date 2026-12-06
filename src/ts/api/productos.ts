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

const TIPO_CAMBIO_USD_BOB = 6.96

const formatoBolivianos = new Intl.NumberFormat('es-BO', {
  style: 'currency',
  currency: 'BOB',
  maximumFractionDigits: 0,
})

export function formatearPrecioApi(valorUsd: number): string {
  return formatoBolivianos.format(valorUsd * TIPO_CAMBIO_USD_BOB)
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
