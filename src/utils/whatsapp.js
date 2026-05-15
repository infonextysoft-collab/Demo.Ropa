const WHATSAPP_PHONE = "51999999999";

export function createWhatsAppLink(product) {
  const message = `Hola, estoy interesado en la prenda: ${product.nombre}. ¿Está disponible?`;

  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
}

export function createGeneralWhatsAppLink() {
  const message = "Hola, quiero consultar sobre las prendas disponibles.";

  return `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
}