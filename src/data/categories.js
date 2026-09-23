export const categories = [
  {
    id: "polos",
    nombre: "Polos",
    descripcion: "Básicos de algodón pima y gramajes pesados, del corte clásico al boxy.",
    imagen: "1618517351616-38fb9c5210c6",
  },
  {
    id: "camisas",
    nombre: "Camisas",
    descripcion: "Oxford, lino y popelina para la oficina, el fin de semana o una salida.",
    imagen: "1589310243389-96a5483213a8",
  },
  {
    id: "casacas",
    nombre: "Casacas y abrigos",
    descripcion: "Bombers, parkas, trench y cuero para cada grado del invierno.",
    imagen: "1544022613-e87ca75a784a",
  },
  {
    id: "tejidos",
    nombre: "Poleras y tejidos",
    descripcion: "French terry, alpaca y punto fino. Abrigo sin perder la forma.",
    imagen: "1529139574466-a303027c1d8b",
  },
  {
    id: "pantalones",
    nombre: "Jeans y pantalones",
    descripcion: "Denim de 13 oz, wide leg, mom fit y chinos con caída perfecta.",
    imagen: "1541099649105-f69ad21f3246",
  },
  {
    id: "vestidos",
    nombre: "Vestidos y faldas",
    descripcion: "Siluetas midi, largas y plisadas para el día y la noche.",
    imagen: "1496747611176-843222e1e57c",
  },
  {
    id: "sastreria",
    nombre: "Sastrería",
    descripcion: "Blazers y ternos con patronaje propio y telas de lana fría.",
    imagen: "1552374196-1ab2a1c593e8",
  },
  {
    id: "zapatillas",
    nombre: "Zapatillas",
    descripcion: "Runners, court y urbanas para completar cualquier outfit.",
    imagen: "1460353581641-37baddab0fa2",
  },
  {
    id: "accesorios",
    nombre: "Accesorios",
    descripcion: "Gorras, lentes, correas y mochilas para cerrar el look.",
    imagen: "1492707892479-7bc8d5a4ee93",
  },
];

export const getCategory = (id) => categories.find((c) => c.id === id);

export const genres = [
  { id: "mujer", nombre: "Mujer" },
  { id: "hombre", nombre: "Hombre" },
  { id: "unisex", nombre: "Unisex" },
];
