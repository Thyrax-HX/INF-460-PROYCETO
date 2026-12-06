export type ItemGaleria = {
  id: string
  imagen: string
  titulo: { es: string; en: string }
  descripcion: { es: string; en: string }
  caracteristicas: { es: string[]; en: string[] }
}

export const ITEMS_GALERIA: ItemGaleria[] = [
  {
    id: 'iphone-15-pro',
    imagen:
      'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=900&q=80',
    titulo: { es: 'iPhone 15 Pro', en: 'iPhone 15 Pro' },
    descripcion: {
      es: 'Acabado en titanio, cámara de 48 MP y el potente chip A17 Pro.',
      en: 'Titanium finish, 48 MP camera and the powerful A17 Pro chip.',
    },
    caracteristicas: {
      es: ['Titanio ligero', 'Cámara 48 MP', 'Chip A17 Pro', 'USB-C'],
      en: ['Lightweight titanium', '48 MP camera', 'A17 Pro chip', 'USB-C'],
    },
  },
  {
    id: 'galaxy-s24-ultra',
    imagen:
      'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=900&q=80',
    titulo: { es: 'Samsung Galaxy S24 Ultra', en: 'Samsung Galaxy S24 Ultra' },
    descripcion: {
      es: 'Pantalla Dynamic AMOLED y cámara principal de 200 MP con S Pen.',
      en: 'Dynamic AMOLED display and a 200 MP main camera with S Pen.',
    },
    caracteristicas: {
      es: ['Cámara 200 MP', 'S Pen incluido', 'Snapdragon 8 Gen 3', '5000 mAh'],
      en: ['200 MP camera', 'S Pen included', 'Snapdragon 8 Gen 3', '5000 mAh'],
    },
  },
  {
    id: 'pixel-8-pro',
    imagen:
      'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=900&q=80',
    titulo: { es: 'Google Pixel 8 Pro', en: 'Google Pixel 8 Pro' },
    descripcion: {
      es: 'Fotografía computacional con IA y siete años de actualizaciones.',
      en: 'AI-powered computational photography and seven years of updates.',
    },
    caracteristicas: {
      es: ['Tensor G3', 'Cámara con IA', '7 años de soporte', 'Pantalla 120 Hz'],
      en: ['Tensor G3', 'AI camera', '7 years of support', '120 Hz display'],
    },
  },
  {
    id: 'xiaomi-14-ultra',
    imagen:
      'https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=900&q=80',
    titulo: { es: 'Xiaomi 14 Ultra', en: 'Xiaomi 14 Ultra' },
    descripcion: {
      es: 'Óptica Leica con sensor de 1 pulgada y carga rápida de 90 W.',
      en: 'Leica optics with a 1-inch sensor and 90 W fast charging.',
    },
    caracteristicas: {
      es: ['Óptica Leica', 'Sensor de 1"', 'Carga 90 W', 'Snapdragon 8 Gen 3'],
      en: ['Leica optics', '1-inch sensor', '90 W charging', 'Snapdragon 8 Gen 3'],
    },
  },
  {
    id: 'oneplus-12',
    imagen:
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=80',
    titulo: { es: 'OnePlus 12', en: 'OnePlus 12' },
    descripcion: {
      es: 'Batería de 5400 mAh, carga de 100 W y cámara Hasselblad.',
      en: '5400 mAh battery, 100 W charging and Hasselblad camera.',
    },
    caracteristicas: {
      es: ['Carga 100 W', 'Batería 5400 mAh', 'Cámara Hasselblad', 'Pantalla 2K'],
      en: ['100 W charging', '5400 mAh battery', 'Hasselblad camera', '2K display'],
    },
  },
  {
    id: 'accesorios',
    imagen:
      'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=900&q=80',
    titulo: { es: 'Accesorios y audio', en: 'Accessories and audio' },
    descripcion: {
      es: 'Audífonos, fundas y cargadores para complementar tu equipo.',
      en: 'Headphones, cases and chargers to complement your device.',
    },
    caracteristicas: {
      es: ['Audio inalámbrico', 'Carga rápida', 'Fundas protectoras', 'Protección de pantalla'],
      en: ['Wireless audio', 'Fast charging', 'Protective cases', 'Screen protection'],
    },
  },
]
