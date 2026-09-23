import { createSignal } from "solid-js";

// Estado global de capas: vista rápida, buscador, menú móvil y guía de tallas.
export const [quickViewProduct, setQuickViewProduct] = createSignal(null);
export const [searchOpen, setSearchOpen] = createSignal(false);
export const [menuOpen, setMenuOpen] = createSignal(false);
// null = cerrada; si no, la pestaña activa ("ropa" | "pantalones" | "zapatillas").
export const [sizeGuideTab, setSizeGuideTab] = createSignal(null);

export const anyOverlayOpen = () =>
  Boolean(quickViewProduct() || searchOpen() || menuOpen() || sizeGuideTab());

export function closeOverlays() {
  setQuickViewProduct(null);
  setSearchOpen(false);
  setMenuOpen(false);
  setSizeGuideTab(null);
}

export const sizeGuideTabFor = (categoria) => {
  if (categoria === "accesorios") return null;
  if (categoria === "pantalones" || categoria === "zapatillas") return categoria;
  return "ropa";
};

// Últimas prendas vistas (solo en memoria de la sesión).
const [recentIds, setRecentIds] = createSignal([]);
export { recentIds };

export function pushRecent(id) {
  setRecentIds((ids) => [id, ...ids.filter((x) => x !== id)].slice(0, 8));
}
