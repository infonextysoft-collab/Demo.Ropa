import { formatPrice } from "./format";

const WHATSAPP_PHONE = "51999999999";

function link(message) {
  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
}

export function createGeneralWhatsAppLink() {
  return link("Hola, quiero consultar por las prendas de la tienda.");
}

// Mensaje completo con talla y color para que el vendedor no tenga que repreguntar.
export function createProductWhatsAppLink(product, options = {}) {
  const lines = [
    `Hola, quiero pedir esta prenda:`,
    `• ${product.nombre} (${formatPrice(product.precio)})`,
  ];

  if (options.color) lines.push(`• Color: ${options.color}`);
  if (options.talla) lines.push(`• Talla: ${options.talla}`);

  lines.push(`Código: ${product.sku}`, `¿Está disponible?`);

  return link(lines.join("\n"));
}

export function createFavoritesWhatsAppLink(products) {
  const items = products.map((p) => `• ${p.nombre} — ${formatPrice(p.precio)}`);
  return link(`Hola, me interesan estas prendas de mi lista:\n${items.join("\n")}`);
}

export function createLookWhatsAppLink(products) {
  const items = products.map((p) => `• ${p.nombre} — ${formatPrice(p.precio)}`);
  return link(`Hola, quiero pedir el look completo:\n${items.join("\n")}\n¿Me ayudan con las tallas?`);
}

export function createHelpWhatsAppLink(topic) {
  return link(`Hola, necesito ayuda con: ${topic}.`);
}
