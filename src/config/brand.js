// Identidad de marca centralizada.
// Todo el diseño (colores, tipografías, radios, nombre, textos de marca) sale de aquí,
// así que adaptar la tienda a un cliente nuevo es editar un preset — no reescribir CSS.

import { createSignal } from "solid-js";

export const brandPresets = {
  kamaq: {
    id: "kamaq",
    nombre: "KAMAQ",
    marca: "K",
    tagline: "Estudio de ropa · Lima",
    descripcion:
      "Ropa contemporánea diseñada en Lima. Prendas con buen corte, telas nobles y precios honestos.",
    instagram: "@kamaq.studio",
    etiquetaSwitcher: "Urbano contemporáneo",
    tokens: {
      "--c-bg": "#f2f2ee",
      "--c-surface": "#ffffff",
      "--c-surface-2": "#e6e6df",
      "--c-ink": "#151614",
      "--c-ink-2": "#5b5d56",
      "--c-line": "#d4d4cc",
      "--c-accent": "#b3441a",
      "--c-accent-ink": "#ffffff",
      "--f-display": '"Archivo", system-ui, sans-serif',
      "--f-body": '"Archivo", system-ui, sans-serif',
      "--display-weight": "800",
      "--display-stretch": "125%",
      "--display-case": "uppercase",
      "--display-tracking": "-0.01em",
      "--display-leading": "0.92",
      "--radius": "2px",
      "--radius-lg": "4px",
      "--radius-btn": "2px",
    },
  },
  lumen: {
    id: "lumen",
    nombre: "Lumen Atelier",
    marca: "L",
    tagline: "Moda de autor",
    descripcion:
      "Prendas de autor con siluetas limpias y acabados cuidados, pensadas para el día a día y las ocasiones especiales.",
    instagram: "@lumen.atelier",
    etiquetaSwitcher: "Editorial femenino",
    tokens: {
      "--c-bg": "#f4f4f7",
      "--c-surface": "#ffffff",
      "--c-surface-2": "#e7e5ee",
      "--c-ink": "#1f1b2c",
      "--c-ink-2": "#5f5a6d",
      "--c-line": "#dad7e2",
      "--c-accent": "#7a2d48",
      "--c-accent-ink": "#ffffff",
      "--f-display": '"Instrument Serif", Georgia, serif',
      "--f-body": '"Inter", system-ui, sans-serif',
      "--display-weight": "400",
      "--display-stretch": "100%",
      "--display-case": "none",
      "--display-tracking": "-0.015em",
      "--display-leading": "1",
      "--radius": "12px",
      "--radius-lg": "20px",
      "--radius-btn": "999px",
    },
  },
  volt: {
    id: "volt",
    nombre: "VOLT/SUR",
    marca: "V",
    tagline: "Streetwear sin reglas",
    descripcion:
      "Streetwear hecho para la calle: siluetas amplias, gráficos propios y ediciones limitadas cada mes.",
    instagram: "@voltsur",
    etiquetaSwitcher: "Streetwear oscuro",
    tokens: {
      "--c-bg": "#0f100e",
      "--c-surface": "#181a17",
      "--c-surface-2": "#242621",
      "--c-ink": "#f1f2ec",
      "--c-ink-2": "#a4a79c",
      "--c-line": "#30332c",
      "--c-accent": "#d4f53c",
      "--c-accent-ink": "#10110e",
      "--f-display": '"Space Grotesk", system-ui, sans-serif',
      "--f-body": '"Space Grotesk", system-ui, sans-serif',
      "--display-weight": "700",
      "--display-stretch": "100%",
      "--display-case": "uppercase",
      "--display-tracking": "-0.035em",
      "--display-leading": "0.9",
      "--radius": "6px",
      "--radius-lg": "10px",
      "--radius-btn": "6px",
    },
  },
};

// Muestra el selector flotante de identidad. Útil en la demo comercial;
// en la tienda final del cliente se pone en false.
export const SHOW_BRAND_SWITCHER = true;

const STORAGE_KEY = "demo-ropa-pro:brand";

function readStoredBrand() {
  // ?marca=volt permite compartir la demo con un estilo concreto.
  const fromUrl = new URLSearchParams(window.location.search).get("marca");
  if (brandPresets[fromUrl]) return fromUrl;

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return brandPresets[stored] ? stored : "kamaq";
  } catch {
    return "kamaq";
  }
}

const [brandId, setBrandId] = createSignal(readStoredBrand());

export const brand = () => brandPresets[brandId()];
export { brandId };

export function applyBrand(id) {
  const preset = brandPresets[id];
  if (!preset) return;

  const root = document.documentElement;
  Object.entries(preset.tokens).forEach(([key, value]) => {
    root.style.setProperty(key, value);
  });
  root.dataset.brand = id;

  setBrandId(id);

  try {
    localStorage.setItem(STORAGE_KEY, id);
  } catch {
    // Sin almacenamiento disponible: la marca solo dura esta sesión.
  }
}
