import type { Idioma } from '../contextos/contextoPreferencias'

const es = {
  'nav.inicio': 'Inicio',
  'nav.catalogo': 'Catálogo',
  'nav.ofertas': 'Ofertas',
  'nav.galeria': 'Galería',
  'nav.novedades': 'Novedades',
  'nav.nosotros': 'Nosotros',
  'nav.contacto': 'Contacto',
  'nav.configuracion': 'Configuración',

  'a11y.navPrincipal': 'Navegación principal',
  'a11y.abrirMenu': 'Abrir menú',
  'a11y.cerrarMenu': 'Cerrar menú',
  'a11y.marca': 'HexaMobile, ir al inicio',
  'a11y.filtrarMarca': 'Filtrar por marca',
  'a11y.grupoTema': 'Seleccionar combinación de colores',
  'a11y.grupoIdioma': 'Seleccionar idioma',
  'a11y.grupoTipografia': 'Seleccionar tipo de letra',
  'a11y.grupoTamano': 'Seleccionar tamaño de letra',
  'a11y.galeria': 'Galería de fotos',
  'a11y.mapa': 'Mapa de ubicación',
  'a11y.intro': 'Animación de bienvenida',
  'a11y.ordenar': 'Ordenar resultados',

  'etiqueta.oferta': 'Oferta',

  'comun.cargando': 'Cargando…',
  'comun.reintentar': 'Reintentar',
  'comun.verMas': 'Ver más',
  'comun.cerrar': 'Cerrar',
  'comun.sinResultados': 'No encontramos resultados.',

  'tema.claro': 'Claro',
  'tema.oscuro': 'Oscuro',
  'tema.neon': 'Neón',

  'idioma.es': 'Español',
  'idioma.en': 'English',

  'tipografia.sistema': 'Sistema',
  'tipografia.serif': 'Serif',
  'tipografia.mono': 'Monoespaciada',
  'tipografia.redondeada': 'Redondeada',

  'tamano.pequeno': 'Pequeño',
  'tamano.medio': 'Medio',
  'tamano.normal': 'Normal',
  'tamano.grande': 'Grande',
  'tamano.extragrande': 'Extra grande',

  'intro.titulo': 'Bienvenido a HexaMobile',
  'intro.subtitulo': 'Tecnología que se adapta a ti',
  'intro.entrar': 'Entrar',

  'inicio.etiqueta': 'Tecnología que se adapta a ti',
  'inicio.titulo': 'Los mejores celulares, al mejor precio',
  'inicio.descripcion':
    'En HexaMobile encuentras los últimos modelos con garantía oficial, envíos a todo el país y planes de pago flexibles.',
  'inicio.verCatalogo': 'Ver catálogo',
  'inicio.ofertasMes': 'Ofertas del mes',
  'inicio.destacados': 'Equipos destacados',
  'inicio.verTodos': 'Ver todos',
  'inicio.envio': 'Envío gratis',
  'inicio.envioDesc': 'En compras mayores a $1,000 MXN.',
  'inicio.garantia': 'Garantía oficial',
  'inicio.garantiaDesc': 'Todos nuestros equipos son nuevos y sellados.',
  'inicio.pago': 'Pago seguro',
  'inicio.pagoDesc': 'Compra protegida y meses sin intereses.',
  'inicio.bannerTitulo': 'Estrena el celular que siempre quisiste',
  'inicio.bannerTexto':
    'Hasta 18 meses sin intereses y envío gratis a todo México.',
  'inicio.bannerBoton': 'Descubrir ofertas',

  'catalogo.titulo': 'Catálogo',
  'catalogo.descripcion':
    'Explora todos los celulares disponibles. Busca, filtra por marca y ordena por precio.',
  'catalogo.buscar': 'Buscar por modelo o marca…',
  'catalogo.todas': 'Todas',
  'catalogo.ordenar': 'Ordenar por',
  'catalogo.ordenRelevancia': 'Relevancia',
  'catalogo.ordenMenor': 'Precio: menor a mayor',
  'catalogo.ordenMayor': 'Precio: mayor a menor',
  'catalogo.sinResultados': 'No encontramos equipos con esos criterios.',

  'ofertas.titulo': 'Ofertas',
  'ofertas.descripcion':
    'Descuentos por tiempo limitado en equipos seleccionados.',
  'ofertas.ahorro': 'Hasta {valor} de ahorro',
  'ofertas.seleccion': 'en la selección de ofertas de este mes.',

  'nosotros.titulo': 'Nosotros',
  'nosotros.descripcion':
    'Somos una tienda especializada en la venta de celulares, comprometida con ofrecer tecnología de calidad y un servicio cercano.',
  'nosotros.historia': 'Nuestra historia',
  'nosotros.historiaTexto':
    'HexaMobile nació con la idea de acercar los mejores equipos a todas las personas. Desde nuestros inicios hemos acompañado a miles de clientes en la elección de su próximo celular, siempre con asesoría honesta, precios justos y garantía en cada compra.',
  'nosotros.statsAnios': 'años de experiencia',
  'nosotros.statsClientes': 'clientes satisfechos',
  'nosotros.statsModelos': 'modelos disponibles',
  'nosotros.statsValoracion': 'valoración promedio',
  'nosotros.define': 'Lo que nos define',
  'nosotros.confianza': 'Confianza',
  'nosotros.confianzaDesc':
    'Equipos originales con garantía oficial en cada compra.',
  'nosotros.asesoria': 'Asesoría',
  'nosotros.asesoriaDesc':
    'Te ayudamos a elegir el celular que mejor se adapta a ti.',
  'nosotros.cercania': 'Cercanía',
  'nosotros.cercaniaDesc':
    'Atención personalizada antes, durante y después de tu compra.',

  'galeria.titulo': 'Galería',
  'galeria.descripcion':
    'Una mirada a los equipos y accesorios que forman parte de nuestro catálogo.',
  'galeria.caracteristicas': 'Características',

  'novedades.titulo': 'Novedades',
  'novedades.descripcion':
    'Equipos y precios actualizados en tiempo real desde una API pública (DummyJSON).',
  'novedades.fuente': 'Fuente: DummyJSON · categoría smartphones',
  'novedades.cargando': 'Cargando equipos desde la API…',
  'novedades.error':
    'No pudimos cargar la información. Revisa tu conexión e inténtalo de nuevo.',
  'novedades.actualizar': 'Actualizar',
  'novedades.rating': 'Valoración',
  'novedades.marca': 'Marca',
  'novedades.stock': 'Disponibles',

  'contacto.titulo': 'Contacto',
  'contacto.descripcion':
    '¿Tienes dudas? Escríbenos y te respondemos en menos de 24 horas.',
  'contacto.datos': 'Datos de contacto',
  'contacto.telefono': 'Teléfono',
  'contacto.correo': 'Correo',
  'contacto.direccion': 'Dirección',
  'contacto.horario': 'Horario',
  'contacto.nombre': 'Nombre',
  'contacto.email': 'Correo electrónico',
  'contacto.mensaje': 'Mensaje',
  'contacto.enviar': 'Enviar mensaje',
  'contacto.exito': '¡Gracias! Hemos recibido tu mensaje.',
  'contacto.mapa': '¿Dónde estamos?',
  'contacto.mapaDesc':
    'Visítanos en nuestra tienda física en el centro de la Ciudad de México.',
  'contacto.verMapa': 'Abrir en OpenStreetMap',

  'config.titulo': 'Configuración',
  'config.descripcion':
    'Personaliza la apariencia y tus preferencias de la tienda.',
  'config.apariencia': 'Apariencia de la tienda',
  'config.aparienciaDesc':
    'Los cambios se aplican al instante en toda la web y se guardan en tu dispositivo.',
  'config.tema': 'Combinación de colores',
  'config.temaDesc': 'Elige entre tres combinaciones de color.',
  'config.idioma': 'Idioma',
  'config.idiomaDesc': 'Cambia el idioma de toda la interfaz.',
  'config.tipografia': 'Tipo de letra',
  'config.tipografiaDesc': 'Selecciona la familia tipográfica de la web.',
  'config.tamano': 'Tamaño de letra',
  'config.tamanoDesc': 'Ajusta el tamaño del texto en toda la web.',
  'config.preferencias': 'Preferencias',
  'config.notificaciones': 'Recibir notificaciones de pedidos',
  'config.promociones': 'Recibir promociones por correo',
  'config.guardar': 'Guardar preferencias',
  'config.guardado': 'Preferencias guardadas.',

  'footer.descripcion':
    'Tu tienda de celulares con la mejor tecnología, garantía oficial y asesoría personalizada.',
  'footer.enlaces': 'Enlaces',
  'footer.contacto': 'Contacto',
  'footer.derechos': '© 2026 HexaMobile. Todos los derechos reservados.',
  'footer.hecho': 'Hecho con React y TypeScript.',
} as const

export type ClaveTraduccion = keyof typeof es

const en: Record<ClaveTraduccion, string> = {
  'nav.inicio': 'Home',
  'nav.catalogo': 'Catalog',
  'nav.ofertas': 'Deals',
  'nav.galeria': 'Gallery',
  'nav.novedades': 'What’s new',
  'nav.nosotros': 'About us',
  'nav.contacto': 'Contact',
  'nav.configuracion': 'Settings',

  'a11y.navPrincipal': 'Main navigation',
  'a11y.abrirMenu': 'Open menu',
  'a11y.cerrarMenu': 'Close menu',
  'a11y.marca': 'HexaMobile, go to home',
  'a11y.filtrarMarca': 'Filter by brand',
  'a11y.grupoTema': 'Select color scheme',
  'a11y.grupoIdioma': 'Select language',
  'a11y.grupoTipografia': 'Select font family',
  'a11y.grupoTamano': 'Select font size',
  'a11y.galeria': 'Photo gallery',
  'a11y.mapa': 'Location map',
  'a11y.intro': 'Welcome animation',
  'a11y.ordenar': 'Sort results',

  'etiqueta.oferta': 'Deal',

  'comun.cargando': 'Loading…',
  'comun.reintentar': 'Retry',
  'comun.verMas': 'See more',
  'comun.cerrar': 'Close',
  'comun.sinResultados': 'No results found.',

  'tema.claro': 'Light',
  'tema.oscuro': 'Dark',
  'tema.neon': 'Neon',

  'idioma.es': 'Español',
  'idioma.en': 'English',

  'tipografia.sistema': 'System',
  'tipografia.serif': 'Serif',
  'tipografia.mono': 'Monospace',
  'tipografia.redondeada': 'Rounded',

  'tamano.pequeno': 'Small',
  'tamano.medio': 'Medium',
  'tamano.normal': 'Normal',
  'tamano.grande': 'Large',
  'tamano.extragrande': 'Extra large',

  'intro.titulo': 'Welcome to HexaMobile',
  'intro.subtitulo': 'Technology that adapts to you',
  'intro.entrar': 'Enter',

  'inicio.etiqueta': 'Technology that adapts to you',
  'inicio.titulo': 'The best phones, at the best price',
  'inicio.descripcion':
    'At HexaMobile you will find the latest models with official warranty, nationwide shipping and flexible payment plans.',
  'inicio.verCatalogo': 'View catalog',
  'inicio.ofertasMes': 'Monthly deals',
  'inicio.destacados': 'Featured phones',
  'inicio.verTodos': 'See all',
  'inicio.envio': 'Free shipping',
  'inicio.envioDesc': 'On orders over $1,000 MXN.',
  'inicio.garantia': 'Official warranty',
  'inicio.garantiaDesc': 'All our devices are new and sealed.',
  'inicio.pago': 'Secure payment',
  'inicio.pagoDesc': 'Protected purchase and interest-free installments.',
  'inicio.bannerTitulo': 'Get the phone you always wanted',
  'inicio.bannerTexto':
    'Up to 18 interest-free months and free shipping across Mexico.',
  'inicio.bannerBoton': 'Discover deals',

  'catalogo.titulo': 'Catalog',
  'catalogo.descripcion':
    'Browse all available phones. Search, filter by brand and sort by price.',
  'catalogo.buscar': 'Search by model or brand…',
  'catalogo.todas': 'All',
  'catalogo.ordenar': 'Sort by',
  'catalogo.ordenRelevancia': 'Relevance',
  'catalogo.ordenMenor': 'Price: low to high',
  'catalogo.ordenMayor': 'Price: high to low',
  'catalogo.sinResultados': 'We could not find phones with those criteria.',

  'ofertas.titulo': 'Deals',
  'ofertas.descripcion': 'Limited-time discounts on selected devices.',
  'ofertas.ahorro': 'Save up to {valor}',
  'ofertas.seleccion': 'on this month’s selection of deals.',

  'nosotros.titulo': 'About us',
  'nosotros.descripcion':
    'We are a store specialized in selling phones, committed to offering quality technology and close service.',
  'nosotros.historia': 'Our story',
  'nosotros.historiaTexto':
    'HexaMobile was born with the idea of bringing the best devices to everyone. Since our beginnings we have helped thousands of customers choose their next phone, always with honest advice, fair prices and a warranty on every purchase.',
  'nosotros.statsAnios': 'years of experience',
  'nosotros.statsClientes': 'happy customers',
  'nosotros.statsModelos': 'available models',
  'nosotros.statsValoracion': 'average rating',
  'nosotros.define': 'What defines us',
  'nosotros.confianza': 'Trust',
  'nosotros.confianzaDesc':
    'Original devices with official warranty on every purchase.',
  'nosotros.asesoria': 'Advice',
  'nosotros.asesoriaDesc':
    'We help you choose the phone that best fits you.',
  'nosotros.cercania': 'Closeness',
  'nosotros.cercaniaDesc':
    'Personalized attention before, during and after your purchase.',

  'galeria.titulo': 'Gallery',
  'galeria.descripcion':
    'A look at the devices and accessories that are part of our catalog.',
  'galeria.caracteristicas': 'Features',

  'novedades.titulo': 'What’s new',
  'novedades.descripcion':
    'Devices and prices updated in real time from a public API (DummyJSON).',
  'novedades.fuente': 'Source: DummyJSON · smartphones category',
  'novedades.cargando': 'Loading devices from the API…',
  'novedades.error':
    'We could not load the information. Check your connection and try again.',
  'novedades.actualizar': 'Refresh',
  'novedades.rating': 'Rating',
  'novedades.marca': 'Brand',
  'novedades.stock': 'In stock',

  'contacto.titulo': 'Contact',
  'contacto.descripcion':
    'Do you have questions? Write to us and we will reply within 24 hours.',
  'contacto.datos': 'Contact details',
  'contacto.telefono': 'Phone',
  'contacto.correo': 'Email',
  'contacto.direccion': 'Address',
  'contacto.horario': 'Opening hours',
  'contacto.nombre': 'Name',
  'contacto.email': 'Email address',
  'contacto.mensaje': 'Message',
  'contacto.enviar': 'Send message',
  'contacto.exito': 'Thank you! We have received your message.',
  'contacto.mapa': 'Where are we?',
  'contacto.mapaDesc':
    'Visit our physical store in downtown Mexico City.',
  'contacto.verMapa': 'Open in OpenStreetMap',

  'config.titulo': 'Settings',
  'config.descripcion': 'Customize the appearance and your store preferences.',
  'config.apariencia': 'Store appearance',
  'config.aparienciaDesc':
    'Changes apply instantly across the website and are saved on your device.',
  'config.tema': 'Color scheme',
  'config.temaDesc': 'Choose between three color combinations.',
  'config.idioma': 'Language',
  'config.idiomaDesc': 'Change the language of the entire interface.',
  'config.tipografia': 'Font family',
  'config.tipografiaDesc': 'Select the website typeface.',
  'config.tamano': 'Font size',
  'config.tamanoDesc': 'Adjust the text size across the website.',
  'config.preferencias': 'Preferences',
  'config.notificaciones': 'Receive order notifications',
  'config.promociones': 'Receive promotions by email',
  'config.guardar': 'Save preferences',
  'config.guardado': 'Preferences saved.',

  'footer.descripcion':
    'Your phone store with the best technology, official warranty and personalized advice.',
  'footer.enlaces': 'Links',
  'footer.contacto': 'Contact',
  'footer.derechos': '© 2026 HexaMobile. All rights reserved.',
  'footer.hecho': 'Built with React and TypeScript.',
}

export const traducciones: Record<Idioma, Record<ClaveTraduccion, string>> = {
  es,
  en,
}

export function traducir(
  idioma: Idioma,
  clave: ClaveTraduccion,
  parametros?: Record<string, string | number>,
): string {
  const texto = traducciones[idioma][clave] ?? clave
  if (!parametros) {
    return texto
  }
  return Object.entries(parametros).reduce(
    (resultado, [nombre, valor]) =>
      resultado.replaceAll(`{${nombre}}`, String(valor)),
    texto,
  )
}
