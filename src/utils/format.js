export function formatPrice(value) {
  return `S/ ${value.toFixed(2)}`;
}

export function discountPercent(product) {
  if (!product.precioAnterior) return 0;
  return Math.round((1 - product.precio / product.precioAnterior) * 100);
}

const MONTHS = [
  "enero", "febrero", "marzo", "abril", "mayo", "junio",
  "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre",
];

export function formatDate(isoDate) {
  const [year, month, day] = isoDate.split("-").map(Number);
  return `${day} de ${MONTHS[month - 1]}, ${year}`;
}

// URL de Unsplash (imgix). `zoom` recorta un detalle de la misma foto: así la galería
// muestra acercamientos reales de la prenda sin necesitar más sesiones de fotos.
export function img(id, { w = 900, ratio, zoom } = {}) {
  let url = `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

  if (ratio) url += `&h=${Math.round(w * ratio)}`;
  if (zoom) url += `&crop=focalpoint&fp-x=${zoom.x}&fp-y=${zoom.y}&fp-z=${zoom.z}`;

  return url;
}
