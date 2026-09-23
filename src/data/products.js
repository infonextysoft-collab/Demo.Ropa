import { getCategory } from "./categories";

// Catálogo de la demo. El plan soporta hasta 250 productos: cada fila de `catalog`
// es una prenda y el resto de campos (slug, SKU, tallas, textos) se completan solos.

export const colorHex = {
  Negro: "#1b1b1a",
  Blanco: "#f6f6f2",
  Hueso: "#e7e1d3",
  "Gris melange": "#a8a9a4",
  "Azul marino": "#1f2a44",
  Celeste: "#a8c3db",
  Denim: "#46618a",
  "Denim oscuro": "#26344b",
  Camel: "#b5875a",
  Arcilla: "#b3441a",
  Oliva: "#5d6a3a",
  "Verde botella": "#1f4d3a",
  Vino: "#6a2234",
  Rojo: "#b3222e",
  Rosa: "#e6b3bf",
  Arena: "#d6c5a6",
  Amarillo: "#e2b42f",
  Lila: "#b7a4d6",
  Marrón: "#6a4932",
  Plata: "#bfc1c2",
  Carey: "#6d4a29",
  Turquesa: "#2a8a8a",
  Morado: "#5a2a6d",
  "Lima neón": "#c6f232",
};

const sizesByCategory = {
  pantalones: ["26", "28", "30", "32", "34"],
  zapatillas: ["38", "39", "40", "41", "42", "43"],
  accesorios: ["Única"],
};

const defaultSizes = ["XS", "S", "M", "L", "XL"];

const copyByCategory = {
  polos: {
    intro: "Un básico pensado para el uso diario, con costuras reforzadas que mantienen la forma lavada tras lavada.",
    detalles: ["Cuello rib de 2 cm", "Costuras dobles en hombros", "Pre-encogido: no pierde talla"],
    cuidado: "Lavar a máquina en frío, del revés. No usar secadora. Planchar a temperatura media.",
  },
  camisas: {
    intro: "Patronaje propio con hombro ligeramente caído y botones de nácar sintético.",
    detalles: ["Cuello con entretela suave", "Puños con dos botones", "Bolsillo de parche"],
    cuidado: "Lavar a mano o ciclo delicado en frío. Planchar húmeda para un mejor acabado.",
  },
  casacas: {
    intro: "Una capa exterior que resiste el día a día y mejora cualquier outfit básico.",
    detalles: ["Forro interior completo", "Bolsillos laterales funcionales", "Cierre y botones metálicos"],
    cuidado: "Limpieza en seco recomendada. Guardar en gancho ancho para conservar los hombros.",
  },
  tejidos: {
    intro: "Tejido suave con peso justo: abriga sin sentirse pesado y no se deforma.",
    detalles: ["Puños y basta en rib", "Hilado de fibra larga que reduce el pilling", "Tejido en Perú"],
    cuidado: "Lavar a mano en agua fría con jabón neutro. Secar extendido a la sombra.",
  },
  pantalones: {
    intro: "Tiro y caída ajustados en nuestro taller para que calcen bien desde el primer uso.",
    detalles: ["Cinco bolsillos", "Remaches metálicos", "Cierre YKK"],
    cuidado: "Lavar del revés en frío y con colores similares. Evitar la secadora para cuidar el color.",
  },
  vestidos: {
    intro: "Silueta favorecedora con tela que cae con movimiento natural.",
    detalles: ["Forro interior ligero", "Cierre invisible", "Largo pensado para estaturas de 1.55 a 1.75 m"],
    cuidado: "Lavar a mano en frío. Colgar para secar. Planchar a baja temperatura por el revés.",
  },
  sastreria: {
    intro: "Sastrería contemporánea: estructura liviana, hombros naturales y ajuste limpio.",
    detalles: ["Solapa de muesca", "Forro de viscosa transpirable", "Ajuste de basta sin costo"],
    cuidado: "Solo limpieza en seco. Ventilar después de cada uso y guardar en funda.",
  },
  zapatillas: {
    intro: "Amortiguación cómoda para todo el día y una suela que no marca el piso.",
    detalles: ["Plantilla acolchada removible", "Suela de caucho antideslizante", "Incluye pasadores extra"],
    cuidado: "Limpiar con paño húmedo y jabón neutro. No lavar a máquina.",
  },
  accesorios: {
    intro: "El detalle que termina el outfit, con materiales pensados para durar.",
    detalles: ["Acabados metálicos anti-óxido", "Empaque de regalo disponible", "Garantía de 6 meses"],
    cuidado: "Limpiar con paño seco. Guardar lejos de la humedad y la luz directa.",
  },
};

// [nombre, categoría, género, precio, precio anterior, foto, colores, extras]
const catalog = [
  // Polos
  ["Polo Boxy Heavy", "polos", "unisex", 79, null, "1583743814966-8936f5b7be1a", ["Negro", "Hueso", "Oliva"], { nuevo: 1, top: 1, material: "Algodón peinado 240 g/m²", fit: "Boxy" }],
  ["Polo Gráfico Original", "polos", "unisex", 69, 89, "1576566588028-4147f3842f27", ["Hueso", "Negro"], { material: "Algodón 180 g/m²", fit: "Regular" }],
  ["Polo Logo Bordado", "polos", "hombre", 75, null, "1618354691373-d851c5c3a990", ["Negro", "Blanco"], { top: 1, material: "Algodón pima", fit: "Regular" }],
  ["Polo Pima Celeste", "polos", "mujer", 59, null, "1564584217132-2271feaeb3c5", ["Celeste", "Blanco", "Rosa"], { material: "Algodón pima 100%", fit: "Slim" }],
  ["Polo Esencial Blanco", "polos", "unisex", 49, null, "1581655353564-df123a1eb820", ["Blanco", "Negro", "Gris melange"], { top: 1, material: "Algodón pima 100%", fit: "Regular" }],
  ["Polo Oversize Estampado", "polos", "hombre", 85, null, "1627225924765-552d49cf47ad", ["Blanco", "Negro"], { nuevo: 1, material: "Algodón 220 g/m²", fit: "Oversize", focus: [0.5, 0.35] }],
  ["Polo Street Negro", "polos", "hombre", 65, 79, "1618517351616-38fb9c5210c6", ["Negro"], { material: "Algodón jersey", fit: "Regular", focus: [0.5, 0.35] }],
  ["Polo Paz Oversize", "polos", "unisex", 72, null, "1503341504253-dff4815485f1", ["Negro", "Blanco"], { estado: "Últimas unidades", material: "Algodón 200 g/m²", fit: "Oversize", focus: [0.5, 0.35] }],
  ["Polo Gráfico Mujer", "polos", "mujer", 62, null, "1554568218-0f1715e72254", ["Blanco"], { nuevo: 1, material: "Algodón 180 g/m²", fit: "Relaxed", focus: [0.5, 0.35] }],
  ["Polo Rock Vintage", "polos", "mujer", 68, 85, "1503342217505-b0a15ec3261c", ["Negro", "Gris melange"], { material: "Algodón lavado", fit: "Regular", focus: [0.5, 0.45] }],
  ["Pack x3 Polos Básicos", "polos", "unisex", 129, 165, "1562157873-818bc0726f68", ["Negro", "Blanco", "Azul marino"], { top: 1, material: "Algodón pima", fit: "Regular" }],
  ["Polo Oversize Clásico", "polos", "unisex", 55, null, "1521572163474-6864f9cf17ab", ["Blanco", "Negro"], { material: "Algodón 200 g/m²", fit: "Oversize" }],

  // Camisas
  ["Camisa Oxford Blanca", "camisas", "hombre", 119, null, "1596755094514-f87e34085b2c", ["Blanco", "Celeste"], { top: 1, material: "Algodón oxford", fit: "Regular" }],
  ["Camisa Lino Natural", "camisas", "unisex", 139, null, "1603252109303-2751441dd157", ["Blanco", "Arena"], { nuevo: 1, material: "Lino y algodón", fit: "Relaxed" }],
  ["Camisa Popelina Color", "camisas", "hombre", 99, 129, "1602810318383-e386cc2a3ccf", ["Azul marino", "Vino", "Blanco"], { material: "Popelina de algodón", fit: "Slim" }],
  ["Camisa Rosa Palo", "camisas", "hombre", 109, null, "1516826957135-700dedea698c", ["Rosa", "Celeste"], { material: "Algodón", fit: "Regular", focus: [0.5, 0.35] }],
  ["Camisa Chambray", "camisas", "hombre", 129, null, "1589310243389-96a5483213a8", ["Celeste"], { nuevo: 1, material: "Chambray", fit: "Regular", focus: [0.5, 0.4] }],
  ["Camisa Celeste Formal", "camisas", "hombre", 115, null, "1620012253295-c15cc3e65df4", ["Celeste", "Blanco"], { material: "Algodón non-iron", fit: "Slim", focus: [0.5, 0.35] }],
  ["Camisa Blanca Sastre", "camisas", "hombre", 125, null, "1598033129183-c4f50c736f10", ["Blanco"], { estado: "Últimas unidades", material: "Algodón twill", fit: "Slim", focus: [0.5, 0.4] }],
  ["Camisa Franela Cuadros", "camisas", "hombre", 119, 145, "1434510423563-c7e99bbc5bbd", ["Rojo", "Azul marino"], { top: 1, material: "Franela de algodón", fit: "Regular", focus: [0.5, 0.4] }],
  ["Camisa Verde Botella", "camisas", "unisex", 109, null, "1523381210434-271e8be1f52b", ["Verde botella", "Negro"], { material: "Viscosa", fit: "Relaxed" }],

  // Casacas y abrigos
  ["Bomber Arcilla", "casacas", "unisex", 229, null, "1591047139829-d91aecb6caea", ["Arcilla", "Negro"], { nuevo: 1, top: 1, material: "Nylon satinado con forro", fit: "Regular" }],
  ["Casaca Cuero Biker", "casacas", "unisex", 349, 399, "1551028719-00167b16eac5", ["Negro"], { top: 1, material: "Cuero sintético premium", fit: "Slim" }],
  ["Trench Camel", "casacas", "mujer", 329, null, "1539533018447-63fcce2678e3", ["Camel", "Negro"], { nuevo: 1, material: "Gabardina de algodón", fit: "Regular", focus: [0.5, 0.4] }],
  ["Casaca Denim Clásica", "casacas", "unisex", 179, null, "1543076447-215ad9ba6923", ["Denim"], { material: "Denim 12 oz", fit: "Regular" }],
  ["Casaca Denim Sherpa", "casacas", "hombre", 219, 259, "1611312449408-fcece27cdbb7", ["Denim oscuro"], { material: "Denim con cuello de corduroy", fit: "Regular" }],
  ["Abrigo Tartán", "casacas", "mujer", 289, null, "1485968579580-b6d095142e6e", ["Azul marino"], { estado: "Últimas unidades", material: "Paño de lana", fit: "Regular", focus: [0.5, 0.4] }],
  ["Parka Oliva", "casacas", "mujer", 259, null, "1544022613-e87ca75a784a", ["Oliva", "Negro"], { top: 1, material: "Algodón encerado", fit: "Relaxed", focus: [0.5, 0.4] }],
  ["Puffer Amarilla", "casacas", "mujer", 239, 299, "1548624313-0396c75e4b1a", ["Amarillo", "Negro"], { material: "Nylon con relleno térmico", fit: "Oversize", focus: [0.5, 0.45] }],
  ["Abrigo Celeste Largo", "casacas", "mujer", 339, null, "1539109136881-3be0616acf4b", ["Celeste"], { nuevo: 1, estado: "Preventa", material: "Paño de lana", fit: "Regular", focus: [0.5, 0.4] }],
  ["Abrigo Negro Clásico", "casacas", "mujer", 319, null, "1554412933-514a83d2f3c8", ["Negro"], { material: "Paño de lana", fit: "Regular", focus: [0.5, 0.45] }],
  ["Abrigo Rosa Oversize", "casacas", "mujer", 299, 349, "1485462537746-965f33f7f6a7", ["Rosa"], { material: "Paño afelpado", fit: "Oversize", focus: [0.5, 0.45] }],
  ["Casaca Cuero Café", "casacas", "hombre", 369, null, "1614252369475-531eba835eb1", ["Marrón"], { material: "Cuero sintético premium", fit: "Regular", focus: [0.5, 0.55] }],
  ["Casaca Moto Negra", "casacas", "hombre", 339, null, "1520975954732-35dd22299614", ["Negro"], { top: 1, material: "Cuero sintético", fit: "Slim", focus: [0.5, 0.45] }],
  ["Casaca Denim Mujer", "casacas", "mujer", 169, 199, "1621184455862-c163dfb30e0f", ["Denim"], { material: "Denim stretch", fit: "Regular", focus: [0.5, 0.45] }],
  ["Casaca Cortavientos", "casacas", "unisex", 189, null, "1604644401890-0bd678c83788", ["Rojo", "Azul marino"], { nuevo: 1, material: "Nylon ripstop", fit: "Regular" }],

  // Poleras y tejidos
  ["Polera Capucha Gris", "tejidos", "unisex", 139, null, "1556821840-3a63f95609a7", ["Gris melange", "Negro"], { top: 1, material: "French terry 320 g/m²", fit: "Relaxed", focus: [0.5, 0.45] }],
  ["Polera Oversize Arena", "tejidos", "unisex", 149, 179, "1578681994506-b8f463449011", ["Arena", "Hueso"], { material: "Algodón perchado", fit: "Oversize" }],
  ["Polera Cuello Redondo", "tejidos", "unisex", 119, null, "1620799140408-edc6dcb6d633", ["Blanco", "Gris melange"], { nuevo: 1, material: "French terry", fit: "Regular" }],
  ["Poncho Tejido Crudo", "tejidos", "mujer", 159, null, "1434389677669-e08b4cac3105", ["Hueso"], { material: "Alpaca y acrílico", fit: "Relaxed" }],
  ["Chompa Celeste Punto", "tejidos", "unisex", 169, null, "1558171813-4c088753af8f", ["Celeste"], { material: "Algodón y alpaca", fit: "Regular" }],
  ["Chompa Trenzada Café", "tejidos", "unisex", 179, 219, "1631541909061-71e349d1f203", ["Marrón", "Hueso"], { nuevo: 1, material: "Baby alpaca", fit: "Relaxed" }],
  ["Chompa Roja Cuello Alto", "tejidos", "mujer", 149, null, "1529139574466-a303027c1d8b", ["Rojo", "Negro"], { material: "Punto fino", fit: "Slim", focus: [0.5, 0.45] }],
  ["Chompa Blanca Texturada", "tejidos", "mujer", 139, null, "1583846783214-7229a91b20ed", ["Blanco"], { estado: "Últimas unidades", material: "Punto texturado", fit: "Regular", focus: [0.5, 0.4] }],

  // Jeans y pantalones
  ["Jean Recto Clásico", "pantalones", "hombre", 159, null, "1542272604-787c3835535d", ["Denim"], { top: 1, material: "Denim 13 oz", fit: "Recto" }],
  ["Jean Slim Negro", "pantalones", "hombre", 149, 179, "1473966968600-fa801b869a1a", ["Negro"], { material: "Denim stretch", fit: "Slim" }],
  ["Jean Dark Raw", "pantalones", "unisex", 189, null, "1624378439575-d8705ad7ae80", ["Denim oscuro"], { nuevo: 1, material: "Denim selvedge", fit: "Recto" }],
  ["Jean Mom Rasgado", "pantalones", "mujer", 139, null, "1541099649105-f69ad21f3246", ["Denim"], { top: 1, material: "Denim rígido", fit: "Mom fit", focus: [0.5, 0.55] }],
  ["Jean Wide Leg", "pantalones", "mujer", 159, null, "1604176354204-9268737828e4", ["Denim", "Denim oscuro"], { nuevo: 1, material: "Denim 100% algodón", fit: "Wide leg" }],
  ["Jogger Cargo Rosa", "pantalones", "mujer", 119, 139, "1594633312681-425c7b97ccd1", ["Rosa", "Negro"], { material: "Gabardina stretch", fit: "Jogger", focus: [0.5, 0.5] }],
  ["Pantalón Rayas Wide", "pantalones", "mujer", 145, null, "1509631179647-0177331693ae", ["Negro"], { material: "Crepé", fit: "Wide leg", focus: [0.5, 0.6] }],
  ["Pantalón Chino Azul", "pantalones", "hombre", 129, null, "1506629082955-511b1aa562c8", ["Azul marino", "Arena"], { material: "Drill de algodón", fit: "Slim" }],
  ["Short Denim Destroyed", "pantalones", "mujer", 89, 109, "1591195853828-11db59a44f6b", ["Celeste"], { estado: "Últimas unidades", material: "Denim", fit: "Regular" }],

  // Vestidos y faldas
  ["Vestido Blanco Hombros", "vestidos", "mujer", 189, null, "1515372039744-b8f02a3ae446", ["Blanco"], { nuevo: 1, material: "Algodón con elastano", fit: "Ajustado", focus: [0.5, 0.4] }],
  ["Vestido Rojo Vuelo", "vestidos", "mujer", 219, null, "1595777457583-95e059d581b8", ["Rojo"], { top: 1, material: "Gasa", fit: "Largo", focus: [0.5, 0.45] }],
  ["Vestido Floral Midi", "vestidos", "mujer", 169, 199, "1496747611176-843222e1e57c", ["Blanco"], { material: "Viscosa estampada", fit: "Midi", focus: [0.5, 0.45] }],
  ["Vestido Rojo Noche", "vestidos", "mujer", 259, null, "1612336307429-8a898d10e223", ["Rojo"], { estado: "Preventa", material: "Crepé", fit: "Largo", focus: [0.5, 0.4] }],
  ["Vestido Camisero Vino", "vestidos", "mujer", 179, null, "1585487000160-6ebcfceb0d03", ["Vino"], { material: "Lino", fit: "Midi", focus: [0.5, 0.45] }],
  ["Vestido Lunares", "vestidos", "mujer", 159, 189, "1502716119720-b23a93e5fe1b", ["Rojo"], { top: 1, material: "Viscosa", fit: "Midi", focus: [0.5, 0.5] }],
  ["Vestido Floral Largo", "vestidos", "mujer", 199, null, "1499939667766-4afceb292d05", ["Rosa"], { material: "Chifón estampado", fit: "Largo", focus: [0.5, 0.5] }],
  ["Vestido Satén Morado", "vestidos", "mujer", 239, null, "1566174053879-31528523f8ae", ["Morado"], { nuevo: 1, material: "Satén", fit: "Largo", focus: [0.5, 0.5] }],
  ["Falda Plisada Blanca", "vestidos", "mujer", 119, null, "1582142306909-195724d33ffc", ["Blanco", "Negro"], { material: "Poliéster plisado", fit: "Mini", focus: [0.5, 0.6] }],
  ["Enterizo Turquesa", "vestidos", "mujer", 189, 229, "1495385794356-15371f348c31", ["Turquesa"], { material: "Crepé", fit: "Wide leg", focus: [0.5, 0.45] }],

  // Sastrería
  ["Terno Azul Slim", "sastreria", "hombre", 499, null, "1507679799987-c73779587ccf", ["Azul marino"], { top: 1, material: "Lana fría", fit: "Slim", focus: [0.5, 0.45] }],
  ["Esmoquin Negro", "sastreria", "hombre", 589, null, "1600091166971-7f9faad6c1e2", ["Negro"], { estado: "Preventa", material: "Lana y satén", fit: "Slim", focus: [0.5, 0.4] }],
  ["Blazer Camel", "sastreria", "hombre", 279, 329, "1552374196-1ab2a1c593e8", ["Camel"], { nuevo: 1, material: "Mezcla de lana", fit: "Regular", focus: [0.5, 0.4] }],
  ["Blazer Negro Mujer", "sastreria", "mujer", 269, null, "1584273143981-41c073dfe8f8", ["Negro"], { top: 1, material: "Crepé sastre", fit: "Regular", focus: [0.5, 0.45] }],

  // Zapatillas
  ["Zapatilla Runner Gris", "zapatillas", "unisex", 289, null, "1460353581641-37baddab0fa2", ["Gris melange", "Blanco"], { top: 1, material: "Malla técnica", fit: "Horma regular" }],
  ["Zapatilla Runner Roja", "zapatillas", "unisex", 299, 349, "1542291026-7eec264c27ff", ["Rojo"], { material: "Malla y TPU", fit: "Horma regular" }],
  ["Zapatilla Urban Blanca", "zapatillas", "unisex", 249, null, "1549298916-b41d501d3772", ["Blanco"], { top: 1, material: "Cuero sintético", fit: "Horma regular" }],
  ["Zapatilla Retro Knit", "zapatillas", "hombre", 319, null, "1508609349937-5ec4ae374ebf", ["Gris melange", "Negro"], { material: "Knit y gamuza", fit: "Horma regular" }],
  ["Zapatilla Training Neón", "zapatillas", "unisex", 269, null, "1606107557195-0e29a4b5b4aa", ["Lima neón"], { nuevo: 1, material: "Malla ligera", fit: "Horma angosta" }],
  ["Zapatilla Canvas Color", "zapatillas", "mujer", 199, 239, "1560769629-975ec94e6a86", ["Blanco"], { material: "Lona y gamuza", fit: "Horma regular" }],
  ["Zapatilla Pastel", "zapatillas", "mujer", 229, null, "1595950653106-6c9ebd614d3a", ["Lila", "Rosa"], { nuevo: 1, material: "Knit", fit: "Horma regular" }],
  ["Zapatilla Air Coral", "zapatillas", "unisex", 309, null, "1600185365483-26d7a4cc7519", ["Arcilla", "Blanco"], { estado: "Últimas unidades", material: "Cuero y malla", fit: "Horma regular" }],
  ["Zapatilla Court Blanca", "zapatillas", "unisex", 219, null, "1603808033192-082d6919d3e1", ["Blanco"], { material: "Cuero sintético", fit: "Horma regular" }],

  // Accesorios
  ["Gorra Negra Bordada", "accesorios", "unisex", 59, 69, "1521369909029-2afed882baee", ["Negro"], { material: "Drill de algodón", fit: "Ajustable" }],
  ["Gorra Blanca Clásica", "accesorios", "unisex", 55, null, "1588850561407-ed78c282e89b", ["Blanco"], { top: 1, material: "Drill de algodón", fit: "Ajustable" }],
  ["Gorra Dad Hat", "accesorios", "hombre", 59, null, "1622445275576-721325763afe", ["Blanco", "Arena"], { material: "Algodón lavado", fit: "Ajustable", focus: [0.5, 0.3] }],
  ["Mochila Urbana Negra", "accesorios", "unisex", 189, null, "1553062407-98eeb64c6a62", ["Negro"], { top: 1, material: "Poliéster repelente al agua", fit: "20 litros" }],
  ["Lentes Wayfarer", "accesorios", "unisex", 129, null, "1572635196237-14b3f281503f", ["Negro"], { material: "Acetato, lunas UV400", fit: "Talla única" }],
  ["Lentes Redondos Metal", "accesorios", "unisex", 139, 169, "1511499767150-a48a237f0083", ["Plata"], { nuevo: 1, material: "Metal, lunas UV400", fit: "Talla única" }],
  ["Lentes Aviador Carey", "accesorios", "unisex", 149, null, "1577803645773-f96470509666", ["Carey"], { material: "Acetato, lunas polarizadas", fit: "Talla única" }],
  ["Set Accesorios Esenciales", "accesorios", "mujer", 219, 259, "1492707892479-7bc8d5a4ee93", ["Negro"], { material: "Cuero sintético y metal", fit: "Talla única" }],
  ["Correa Cuero Marrón", "accesorios", "hombre", 99, null, "1479064555552-3ef4979f8908", ["Marrón"], { estado: "Últimas unidades", material: "Cuero genuino", fit: "Ajustable" }],
];

function slugify(text) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export const products = catalog.map(
  ([nombre, categoria, genero, precio, precioAnterior, imagen, colores, extra], index) => {
    const id = index + 1;
    const tallas = sizesByCategory[categoria] || defaultSizes;
    const copy = copyByCategory[categoria];
    const [fx, fy] = extra.focus || [0.5, 0.5];

    // Tallas agotadas deterministas para que la demo muestre ese estado.
    const agotadas = tallas.length > 1
      ? tallas.filter((_, i) => (id % 4 === 0 && i === 0) || (id % 7 === 0 && i === tallas.length - 1))
      : [];

    return {
      id,
      slug: slugify(nombre),
      sku: `PR-${String(id).padStart(4, "0")}`,
      nombre,
      categoria,
      categoriaNombre: getCategory(categoria).nombre,
      genero,
      precio,
      precioAnterior,
      imagen,
      focus: { x: fx, y: fy },
      colores,
      tallas,
      agotadas,
      estado: extra.estado || "Disponible",
      nuevo: Boolean(extra.nuevo),
      masVendido: Boolean(extra.top),
      material: extra.material,
      fit: extra.fit,
      descripcion: `${copy.intro} Confeccionado en ${extra.material.toLowerCase()} con calce ${extra.fit.toLowerCase()}.`,
      detalles: [...copy.detalles, `Calce: ${extra.fit}`, `Material: ${extra.material}`],
      cuidado: copy.cuidado,
    };
  }
);

export const getProductBySlug = (slug) => products.find((p) => p.slug === slug);
export const getProductById = (id) => products.find((p) => p.id === id);

export const countByCategory = (categoryId) =>
  products.filter((p) => p.categoria === categoryId).length;

export const priceRanges = [
  { id: "todos", nombre: "Todos los precios", min: 0, max: Infinity },
  { id: "0-99", nombre: "Hasta S/ 99", min: 0, max: 99 },
  { id: "100-199", nombre: "S/ 100 – S/ 199", min: 100, max: 199 },
  { id: "200-299", nombre: "S/ 200 – S/ 299", min: 200, max: 299 },
  { id: "300", nombre: "Desde S/ 300", min: 300, max: Infinity },
];
