export const announcements = [
  "Envío gratis en Lima por compras desde S/ 199",
  "Cambios de talla gratis hasta 30 días",
  "Paga con Yape, Plin, transferencia o tarjeta",
];

export const heroSlides = [
  {
    eyebrow: "Nueva colección · Invierno 26",
    titulo: "Capas que se mueven contigo",
    texto: "Abrigos con estructura, alpaca peruana y el color arcilla. Diseñado en Lima para el día a día.",
    cta: { label: "Comprar colección", href: "/tienda/casacas" },
    imagenes: ["1539533018447-63fcce2678e3", "1544022613-e87ca75a784a"],
  },
  {
    eyebrow: "Denim Lab",
    titulo: "El jean que te va a durar años",
    texto: "Denim de 13 oz, costuras reforzadas y cinco calces para encontrar el tuyo.",
    cta: { label: "Ver jeans", href: "/tienda/pantalones" },
    imagenes: ["1541099649105-f69ad21f3246", "1621184455862-c163dfb30e0f"],
  },
  {
    eyebrow: "Básicos pima",
    titulo: "Básicos que no pasan de moda",
    texto: "Algodón pima 100 % peruano en cortes regular, slim y boxy. Desde S/ 49.",
    cta: { label: "Ver polos", href: "/tienda/polos" },
    imagenes: ["1618517351616-38fb9c5210c6", "1554568218-0f1715e72254"],
  },
];

export const benefits = [
  { icon: "truck", titulo: "Envío en 24–48 h", texto: "Gratis en Lima desde S/ 199" },
  { icon: "refresh", titulo: "Cambios en 30 días", texto: "Sin costo y sin preguntas" },
  { icon: "card", titulo: "Pagos flexibles", texto: "Yape, Plin y tarjetas" },
  { icon: "whatsapp", titulo: "Asesoría real", texto: "Te ayudamos con tu talla" },
];

// Look con puntos interactivos (coordenadas en % sobre la foto recortada a 3:4).
export const shopTheLook = {
  imagen: "1582142306909-195724d33ffc",
  titulo: "Compra el look",
  texto:
    "Toca los puntos para ver cada prenda. Casaca denim sobre falda plisada: la combinación más pedida de la temporada.",
  puntos: [
    { productId: 35, x: 54, y: 14 },
    { productId: 62, x: 55, y: 40 },
    { productId: 84, x: 22, y: 62 },
  ],
};

export const testimonials = [
  {
    texto: "Pedí el jean recto por WhatsApp con mis medidas y me quedó perfecto. Llegó al día siguiente.",
    nombre: "Andrea M.",
    ciudad: "Surco, Lima",
    producto: "Jean Recto Clásico",
  },
  {
    texto: "La calidad del polo boxy es otra cosa. Lo he lavado mil veces y sigue igual. Ya compré tres colores.",
    nombre: "Diego R.",
    ciudad: "Arequipa",
    producto: "Polo Boxy Heavy",
  },
  {
    texto: "Me cambiaron la talla del abrigo sin ningún problema. La atención es rápida y muy amable.",
    nombre: "Lucía P.",
    ciudad: "Miraflores, Lima",
    producto: "Trench Camel",
  },
];

export const instagramImages = [
  "1469334031218-e382a71b716b",
  "1515886657613-9f3515b0c78f",
  "1488161628813-04466f872be2",
  "1550614000-4895a10e1bfd",
  "1535295972055-1c762f4483e5",
  "1487222477894-8943e31ef7b2",
];

export const faqs = [
  {
    grupo: "Pedidos y pagos",
    items: [
      { pregunta: "¿Cómo hago un pedido?", respuesta: "Elige tu prenda, selecciona talla y color y presiona “Pedir por WhatsApp”. Te llegará un mensaje con todo el detalle listo para enviar y un asesor confirmará stock y entrega en minutos." },
      { pregunta: "¿Qué métodos de pago aceptan?", respuesta: "Yape, Plin, transferencia bancaria (BCP, Interbank, BBVA) y tarjetas de crédito o débito mediante link de pago seguro." },
      { pregunta: "¿Puedo separar una prenda?", respuesta: "Sí, separamos prendas por 24 horas con un adelanto del 30 %." },
    ],
  },
  {
    grupo: "Envíos",
    items: [
      { pregunta: "¿Cuánto demora el envío?", respuesta: "En Lima Metropolitana entre 24 y 48 horas hábiles. A provincias entre 2 y 5 días hábiles mediante Shalom u Olva Courier." },
      { pregunta: "¿Cuánto cuesta el envío?", respuesta: "Gratis en Lima por compras desde S/ 199. Para montos menores cuesta S/ 12. A provincias desde S/ 15 según destino." },
      { pregunta: "¿Puedo recoger en tienda?", respuesta: "Sí, puedes recoger sin costo en nuestro showroom de Barranco de lunes a sábado." },
    ],
  },
  {
    grupo: "Cambios y devoluciones",
    items: [
      { pregunta: "¿Puedo cambiar la talla?", respuesta: "Tienes 30 días para cambiar talla o modelo. La prenda debe estar sin uso y con etiquetas. En Lima el primer cambio es gratis." },
      { pregunta: "¿Hacen devoluciones de dinero?", respuesta: "Sí, si la prenda llegó con fallas de fabricación devolvemos el 100 % del pago en un plazo de 7 días hábiles." },
    ],
  },
  {
    grupo: "Tallas",
    items: [
      { pregunta: "¿Cómo sé cuál es mi talla?", respuesta: "Revisa la guía de tallas en cada producto. Si tienes dudas, envíanos tus medidas por WhatsApp y te recomendamos la talla ideal." },
      { pregunta: "¿Las tallas son peruanas o americanas?", respuesta: "Usamos tallaje peruano estándar. Nuestros cortes oversize y boxy ya vienen holgados, así que te recomendamos tu talla habitual." },
    ],
  },
];

export const sizeGuide = {
  ropa: {
    columnas: ["Talla", "Pecho (cm)", "Cintura (cm)", "Cadera (cm)"],
    filas: [
      ["XS", "82–86", "64–68", "88–92"],
      ["S", "87–92", "69–74", "93–98"],
      ["M", "93–98", "75–80", "99–104"],
      ["L", "99–105", "81–87", "105–110"],
      ["XL", "106–112", "88–95", "111–117"],
    ],
  },
  pantalones: {
    columnas: ["Talla", "Cintura (cm)", "Cadera (cm)", "Largo de pierna (cm)"],
    filas: [
      ["26", "66–68", "88–91", "76"],
      ["28", "71–73", "93–96", "78"],
      ["30", "76–78", "98–101", "80"],
      ["32", "81–83", "103–106", "81"],
      ["34", "86–88", "108–111", "82"],
    ],
  },
  zapatillas: {
    columnas: ["Talla PE", "Talla US", "Largo del pie (cm)"],
    filas: [
      ["38", "6", "24.0"],
      ["39", "6.5", "24.6"],
      ["40", "7.5", "25.3"],
      ["41", "8", "26.0"],
      ["42", "9", "26.6"],
      ["43", "10", "27.3"],
    ],
  },
};
