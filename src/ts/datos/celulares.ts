export type Celular = {
  id: string
  marca: string
  modelo: string
  precio: number
  precioAnterior?: number
  camara: string
  bateria: string
  almacenamiento: string
  imagen: string
}

export const CELULARES: Celular[] = [
  {
    id: 'iphone-15-pro',
    marca: 'Apple',
    modelo: 'iPhone 15 Pro',
    precio: 21999,
    camara: '48 MP',
    bateria: '3274 mAh',
    almacenamiento: '256 GB',
    imagen:
      'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'galaxy-s24',
    marca: 'Samsung',
    modelo: 'Galaxy S24',
    precio: 18999,
    camara: '50 MP',
    bateria: '4000 mAh',
    almacenamiento: '256 GB',
    imagen:
      'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'xiaomi-14',
    marca: 'Xiaomi',
    modelo: 'Xiaomi 14',
    precio: 14999,
    camara: '50 MP Leica',
    bateria: '4610 mAh',
    almacenamiento: '256 GB',
    imagen:
      'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'pixel-8',
    marca: 'Google',
    modelo: 'Pixel 8',
    precio: 15999,
    camara: '50 MP',
    bateria: '4575 mAh',
    almacenamiento: '128 GB',
    imagen:
      'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'edge-50-pro',
    marca: 'Motorola',
    modelo: 'Edge 50 Pro',
    precio: 12999,
    camara: '50 MP',
    bateria: '4500 mAh',
    almacenamiento: '256 GB',
    imagen:
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'oneplus-12',
    marca: 'OnePlus',
    modelo: 'OnePlus 12',
    precio: 17999,
    camara: '50 MP Hasselblad',
    bateria: '5400 mAh',
    almacenamiento: '256 GB',
    imagen:
      'https://images.unsplash.com/photo-1567581935884-3349723552ca?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'galaxy-a55',
    marca: 'Samsung',
    modelo: 'Galaxy A55',
    precio: 7999,
    camara: '50 MP',
    bateria: '5000 mAh',
    almacenamiento: '128 GB',
    imagen:
      'https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'iphone-13',
    marca: 'Apple',
    modelo: 'iPhone 13',
    precio: 11999,
    precioAnterior: 13999,
    camara: '12 MP',
    bateria: '3227 mAh',
    almacenamiento: '128 GB',
    imagen:
      'https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'redmi-note-13-pro',
    marca: 'Xiaomi',
    modelo: 'Redmi Note 13 Pro',
    precio: 6499,
    precioAnterior: 7499,
    camara: '200 MP',
    bateria: '5100 mAh',
    almacenamiento: '256 GB',
    imagen:
      'https://images.unsplash.com/photo-1523206489230-c012c64b2b48?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'moto-g84',
    marca: 'Motorola',
    modelo: 'Moto G84',
    precio: 5499,
    precioAnterior: 6299,
    camara: '50 MP',
    bateria: '5000 mAh',
    almacenamiento: '256 GB',
    imagen:
      'https://images.unsplash.com/photo-1556656793-08538906a9f8?auto=format&fit=crop&w=700&q=80',
  },
]

const formatoPrecio = new Intl.NumberFormat('es-MX', {
  style: 'currency',
  currency: 'MXN',
  maximumFractionDigits: 0,
})

export function formatearPrecio(valor: number): string {
  return formatoPrecio.format(valor)
}
