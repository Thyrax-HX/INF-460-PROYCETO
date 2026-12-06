# HexaMobile — Documentación del proyecto

Aplicación web desarrollada con **React + TypeScript + CSS** para la tienda ficticia de
celulares **HexaMobile**. El proyecto cumple los requisitos de la asignatura
INF-460 Desarrollo Web Front-End 2026.

---

## 1. Descripción general

HexaMobile es una página web de una tienda de celulares boliviana, ubicada en Potosí, con
siete páginas navegables,
diseño responsive, cambio de idioma (español/inglés), cambio de tipografía y tamaño de
letra, tres combinaciones de color, galería de fotos, mapa de ubicación, formulario de
contacto, consumo de una API pública y animaciones (incluida una animación de bienvenida
y un fondo decorado animado).

Toda la interfaz está construida con componentes de React y estilos en CSS puro. La lógica
está escrita en TypeScript.

---

## 2. Tecnologías utilizadas

| Tecnología | Uso |
| --- | --- |
| React 19 | Construcción de la interfaz por componentes |
| TypeScript | Tipado de datos, contextos, props y utilidades |
| Vite 8 | Servidor de desarrollo y empaquetado |
| CSS puro | Estilos, temas, responsive y animaciones |
| Oxlint | Revisión de reglas de React y TypeScript |
| DummyJSON | API pública de productos (celulares) |
| OpenStreetMap | Mapa de ubicación de la empresa |

No se usan librerías externas de UI, enrutado ni internacionalización: todo está
implementado con React y CSS propios.

---

## 3. Cómo ejecutar el proyecto

```bash
# Instalar dependencias
npm install

# Servidor de desarrollo
npm run dev

# Compilar para producción
npm run build

# Revisar el código
npm run lint
```

> En Windows, si PowerShell bloquea `npm`, usar `npm.cmd`.

---

## 4. Estructura de carpetas

```
src/
├── assets/                 Imágenes e iconos
├── css/
│   ├── shared/
│   │   ├── paleta.css      Variables de color base
│   │   └── temas.css       Variables por tema (claro, oscuro, neón)
│   ├── preferencias.css    Tipografía, tamaños y selectores
│   ├── index.css           Estilos base, botones, footer
│   ├── barra-navegacion.css
│   ├── paginas.css         Estilos de páginas y tarjetas
│   ├── galeria.css         Estilos de la galería
│   ├── novedades.css       Estilos de la página de API
│   ├── mapa.css            Estilos del mapa
│   ├── intro.css           Animación de bienvenida
│   └── animaciones.css     Animaciones globales y responsive
└── ts/
    ├── api/
    │   └── productos.ts    Consumo de DummyJSON
    ├── componentes/
    │   ├── barra-navegacion/
    │   ├── banner-principal/
    │   ├── intro-bienvenida/
    │   ├── mapa-ubicacion/
    │   ├── pie-pagina/
    │   ├── selector-idioma/
    │   ├── selector-tamano/
    │   ├── selector-tipografia/
    │   ├── slector-tema/
    │   ├── tarjeta-api/
    │   ├── tarjeta-celular/
    │   └── tarjeta-galeria/
    ├── contextos/
    │   ├── contextoPreferencias.ts
    │   ├── ProveedorPreferencias.tsx
    │   ├── contextoTema.ts
    │   └── ProveedorTema.tsx
    ├── datos/
    │   ├── celulares.ts    Lista local de celulares
    │   └── galeria.ts      Datos de la galería
    ├── hooks/
    │   └── useRuta.ts      Enrutado por hash
    ├── i18n/
    │   └── traducciones.ts Diccionarios ES/EN
    ├── navegacion/
    │   └── rutas.ts        Definición de rutas
    ├── paginas/
    │   ├── inicio/
    │   ├── ofertas/
    │   ├── galeria/
    │   ├── novedades/
    │   ├── nosotros/
    │   ├── contacto/
    │   └── configuracion/
    ├── App.tsx
    └── main.tsx
```

---

## 5. Páginas (7)

| Página | Ruta | Contenido |
| --- | --- | --- |
| Inicio | `#/inicio` | Banner principal, equipos destacados, banner promocional y beneficios |
| Ofertas | `#/ofertas` | Equipos con descuento y ahorro total calculado |
| Galería | `#/galeria` | Fotos de equipos con sus características |
| Novedades | `#/novedades` | Productos obtenidos en tiempo real desde DummyJSON |
| Nosotros | `#/nosotros` | Historia, estadísticas y valores de la empresa |
| Contacto | `#/contacto` | Datos, formulario y mapa de ubicación |
| Configuración | `#/configuracion` | Tema, idioma, tipografía, tamaño y preferencias |

La navegación está disponible en **todas** las páginas mediante la barra superior y el
pie de página. El enrutado usa el hash de la URL (`useRuta`), por lo que no requiere
configuración adicional del servidor.

---

## 6. Componentes (12)

1. **BarraNavegacion** — Encabezado con logo, menú responsive (hamburguesa) y controles
   de idioma y tema.
2. **BannerPrincipal** — Banner de la página de inicio con llamada a la acción.
3. **IntroBienvenida** — Animación de bienvenida a pantalla completa con auto cierre.
4. **PiePagina** — Pie con descripción, enlaces y datos de contacto.
5. **SelectorTema** — Selector de las tres combinaciones de color.
6. **SelectorIdioma** — Selector español/inglés.
7. **SelectorTipografia** — Selector de familia tipográfica.
8. **SelectorTamano** — Selector de tamaño de letra (5 niveles).
9. **TarjetaCelular** — Tarjeta de un celular con imagen real y especificaciones.
10. **TarjetaGaleria** — Tarjeta de una foto de la galería con características.
11. **TarjetaApi** — Tarjeta de un producto obtenido de la API.
12. **MapaUbicacion** — Mapa embebido de OpenStreetMap con enlace externo.

---

## 7. Funcionalidades principales

### 7.1 Idioma español / inglés

- Diccionario en `src/ts/i18n/traducciones.ts` con las claves de toda la interfaz.
- Contexto `PreferenciasContexto` expone la función `t(clave, parametros?)`.
- La función `traducir(idioma, clave, parametros)` busca el texto y permite interpolar
  valores, por ejemplo `{valor}` en las ofertas.
- El idioma se guarda en `localStorage` (`hexamobile-idioma`) y actualiza
  `document.documentElement.lang`.
- Se puede cambiar desde la barra superior y desde Configuración.

### 7.2 Tipo de letra y tamaño

- Tipografías: **Sistema**, **Serif**, **Monoespaciada** y **Redondeada**.
- Tamaños: **Pequeño (14px)**, **Medio (15px)**, **Normal (16px)**, **Grande (18px)** y
  **Extra grande (20px)**.
- Se aplican con atributos en `<html>`: `data-tipografia` y `data-tamano`, definidos en
  `src/css/preferencias.css`.
- El tamaño se basa en `rem`, por lo que escala toda la web de forma proporcional.
- Preferencias persistidas en `localStorage`.

### 7.3 Tres combinaciones de color

- **Claro**, **Oscuro** y **Neón**.
- Variables definidas en `src/css/shared/temas.css` y aplicadas con
  `document.documentElement.setAttribute('data-theme', tema)`.
- Persistencia en `localStorage` (`hexamobile-tema`).

### 7.4 Responsive

- Barra de navegación con menú hamburguesa por debajo de 860px.
- Rejillas fluidas con `auto-fill` / `auto-fit`.
- Galería y novedades pasan a una columna en móvil.
- Mapa y contacto pasan a una columna por debajo de 760px.
- Ajustes adicionales en `src/css/animaciones.css`.

### 7.5 Galería de fotos

- Datos bilingües en `src/ts/datos/galeria.ts`.
- Cada foto muestra título, descripción y una lista de características.
- Las imágenes usan `loading="lazy"` y un respaldo automático (`picsum.photos`) si la
  imagen original falla.

### 7.6 Mapa geográfico

- Componente `MapaUbicacion` con un `iframe` de OpenStreetMap centrado en el centro de
  **Potosí, Bolivia**, y un enlace para abrir el mapa completo.

### 7.7 Formulario y manejo de listas

- Formulario de contacto con nombre, correo y mensaje, y mensaje de éxito.
- Inicio y Ofertas muestran listas de celulares con imagen, especificaciones y precios.
- Galería y API muestran listas de datos con imágenes.

### 7.8 Imágenes de los celulares

- Cada celular de `src/ts/datos/celulares.ts` incluye una imagen real alojada en
  Unsplash.
- `TarjetaCelular` muestra la imagen con `loading="lazy"` y un respaldo automático
  (`picsum.photos`) si la imagen original falla.

### 7.9 Consumo de API

- Archivo `src/ts/api/productos.ts`.
- Endpoint: `https://dummyjson.com/products/category/smartphones?limit=12`.
- Función `obtenerSmartphones(signal)` con `AbortController`.
- Estados de **cargando** (esqueletos), **error** (con reintento) y **listo**.
- Botón para actualizar los datos.

### 7.10 Animaciones

- Animación de bienvenida (`IntroBienvenida`) con logo, órbitas y barra de progreso.
- Aparición escalonada de secciones y tarjetas (`animaciones.css`).
- Fondo decorado animado con brillos que se desplazan detrás del contenido.
- Microinteracciones al pasar el ratón sobre tarjetas y botones.
- Degradado animado en el banner promocional.
- Se respeta `prefers-reduced-motion` para accesibilidad.

### 7.11 Datos de Bolivia

- Los precios se muestran en **bolivianos (Bs)** con formato `es-BO`.
- Los precios de la API (en dólares) se convierten a bolivianos con un tipo de cambio de
  referencia antes de mostrarse.
- El mapa, la dirección, el teléfono (`+591`) y el correo (`.bo`) corresponden a
  **Potosí, Bolivia**.
- Los envíos y la atención se describen para todo el país.

---

## 8. Funciones destacadas

| Función | Archivo | Descripción |
| --- | --- | --- |
| `useRuta()` | `hooks/useRuta.ts` | Lee y actualiza la ruta desde el hash y hace scroll al inicio |
| `usePreferencias()` | `contextos/contextoPreferencias.ts` | Acceso a idioma, tipografía, tamaño y traducción |
| `traducir()` | `i18n/traducciones.ts` | Devuelve el texto traducido e interpola parámetros |
| `ProveedorPreferencias` | `contextos/ProveedorPreferencias.tsx` | Estado global y persistencia de preferencias |
| `ProveedorTema` | `contextos/ProveedorTema.tsx` | Estado global y persistencia del tema |
| `obtenerSmartphones()` | `api/productos.ts` | Consulta los celulares de DummyJSON |
| `formatearPrecio()` | `datos/celulares.ts` | Formatea precios en bolivianos (Bs) |
| `formatearPrecioApi()` | `api/productos.ts` | Convierte los precios de la API (USD) a bolivianos (Bs) |
| `esRuta()` | `navegacion/rutas.ts` | Valida que una cadena sea una ruta válida |
| `TarjetaCelular` | `componentes/tarjeta-celular` | Renderiza un celular con sus especificaciones |
| `TarjetaGaleria` | `componentes/tarjeta-galeria` | Renderiza una foto con sus características |
| `TarjetaApi` | `componentes/tarjeta-api` | Renderiza un producto de la API |

---

## 9. Persistencia

Se guarda en `localStorage`:

| Clave | Valores |
| --- | --- |
| `hexamobile-tema` | `claro`, `oscuro`, `neon` |
| `hexamobile-idioma` | `es`, `en` |
| `hexamobile-tamano` | `pequeno`, `medio`, `normal`, `grande`, `extragrande` |
| `hexamobile-tipografia` | `sistema`, `serif`, `mono`, `redondeada` |

---

## 10. Cumplimiento de requisitos

| Requisito | Estado | Dónde |
| --- | --- | --- |
| React + CSS + TypeScript | ✅ | Todo el proyecto |
| Mínimo 5 páginas | ✅ | 7 páginas |
| Mínimo 10 componentes | ✅ | 12 componentes |
| Página principal y complementarias con menú | ✅ | `rutas.ts`, `BarraNavegacion` |
| Navegabilidad en todas las páginas | ✅ | Barra superior y pie |
| Responsive (ordenador y celular) | ✅ | CSS con media queries |
| Cambio de tipo y tamaño de letra | ✅ | `preferencias.css`, selectores |
| Idioma español e inglés | ✅ | `i18n/traducciones.ts` |
| Al menos 3 combinaciones de color | ✅ | Claro, oscuro y neón |
| Banner, menú, sección de información y pie | ✅ | Inicio y layout general |
| Galería de fotos con características | ✅ | `#/galeria` |
| Mapa geográfico de la empresa | ✅ | `MapaUbicacion` en `#/contacto` |
| Formulario y manejo de listas con imágenes | ✅ | Contacto, inicio, ofertas y galería |
| Información desde una API | ✅ | `#/novedades` (DummyJSON) |
| Animaciones y animación de bienvenida | ✅ | `intro.css`, `animaciones.css` |
| Documentación | ✅ | Este archivo |

---

## 11. Historial de cambios (commits)

| Commit | Descripción |
| --- | --- |
| `chore(assets)` | Consolidación del estado inicial del proyecto y logo |
| `feat(preferencias)` | Idioma ES/EN, tipografía y tamaño de fuente |
| `feat(intro)` | Animación de bienvenida con auto cierre |
| `feat(galeria)` | Página de galería con fotos y características |
| `feat(api)` | Página de novedades con datos de DummyJSON |
| `feat(mapa)` | Mapa de ubicación y traducción de Contacto |
| `feat(paginas)` | Banner principal, búsqueda de catálogo y traducción completa |
| `feat(animaciones)` | Animaciones globales y ajustes responsive |
| `docs` | Documentación del proyecto |
| `fix(rutas)` | Limpieza de referencias y estilos de la página de catálogo eliminada |
| `feat(imagenes)` | Imágenes reales en las tarjetas de celulares |
| `fix(mapa)` | Mapa y datos de contacto en Potosí, Bolivia |
| `feat(estilos)` | Fondo animado, mayor contraste y corrección de desbordes |

---

## 12. Mejoras futuras

- Añadir pruebas automatizadas con Vitest y Testing Library.
- Persistir el formulario y las preferencias de usuario en un backend.
- Añadir un carrito de compras y pasarela de pago.
- Implementar carga diferida de páginas con `React.lazy`.
- Añadir más idiomas al sistema de traducciones.
