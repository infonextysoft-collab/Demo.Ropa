# Demo Ropa — plan con catálogo amplio y blog

Demo de tienda de ropa para el plan superior al Esencial (`../Demo-Ropa`). Mismo stack
(SolidJS + Vite + `@solidjs/router`) y mismo flujo de pedido por WhatsApp, con diseño de marca
propio, catálogo de hasta 250 productos organizado por categorías y sección de blog/novedades.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build
npm run deploy   # compila, crea 404.html (rutas internas en GitHub Pages) y publica
```

## Qué la diferencia de la demo Esencial

| | Esencial | Esta demo |
|---|---|---|
| Productos | 8, sin paginar | 85 de ejemplo, preparado para 250 con "Cargar más" |
| Diseño | Plantilla genérica | Identidad de marca por tokens (colores, tipografías, radios, nombre) |
| Categorías | Filtro simple | Página de categorías, rutas `/tienda/:categoria`, conteos y banner por categoría |
| Filtros | Categoría y precio | Género, talla, color, rango de precio, oferta, entrega inmediata; guardados en la URL |
| Blog | — | Listado con temas, artículo destacado y artículos con productos enlazados |
| Ficha de producto | Foto y descripción | Galería con acercamientos, color y talla, tallas agotadas, guía de tallas, acordeones |
| Extras | — | Vista rápida, buscador en vivo, favoritos, "Compra el look", vistos recientemente, newsletter, ayuda/FAQ, libro de reclamaciones |

## Adaptar a un cliente

**Marca** — `src/config/brand.js`. Cada preset define nombre, textos y tokens CSS. Para un
cliente nuevo: copiar un preset, cambiar valores y dejarlo como predeterminado en
`readStoredBrand`. Si la fuente es otra, agregarla al enlace de Google Fonts de `index.html`.

- `SHOW_BRAND_SWITCHER = false` oculta el panel "Probar identidad" (solo sirve para la venta).
- `?marca=kamaq | lumen | volt` abre la demo con un estilo concreto, útil para enviar por WhatsApp.

**WhatsApp** — número en `src/utils/whatsapp.js` (`WHATSAPP_PHONE`).

**Productos** — `src/data/products.js`. Cada fila del arreglo `catalog` es una prenda:

```js
["Nombre", "categoria", "mujer|hombre|unisex", precio, precioAnterior|null, "id-foto-unsplash",
 ["Color", ...], { nuevo: 1, top: 1, estado: "Últimas unidades", material: "...", fit: "...", focus: [x, y] }]
```

El slug, SKU, tallas por categoría, textos y galería se generan solos. `focus` indica dónde
hacer el acercamiento de la galería (0–1). Con fotos propias del cliente, cambiar `img()` en
`src/utils/format.js` para que apunte a su hosting.

**Categorías** — `src/data/categories.js`. **Blog** — `src/data/blog.js` (bloques `p`, `h2`,
`quote`, `list`, `image` y `productos` enlazados por id). **Portada, envíos, FAQ y guía de
tallas** — `src/data/content.js`.

## Estructura

```
src/
  config/brand.js        identidad de marca (tokens)
  data/                  productos, categorías, blog y contenidos
  store/                 favoritos (localStorage) y capas abiertas
  components/            Header con mega menú, ProductCard, QuickView, SearchOverlay, SizeGuide…
  pages/                 Home, Shop, Categories, ProductDetail, Blog, BlogPost, About, Help, Favorites
```
