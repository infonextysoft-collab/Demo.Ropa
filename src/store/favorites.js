import { createSignal } from "solid-js";

const STORAGE_KEY = "demo-ropa-pro:favoritos";

function readStored() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

const [favoriteIds, setFavoriteIds] = createSignal(readStored());

function persist(ids) {
  setFavoriteIds(ids);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // Sin almacenamiento: la lista vive solo mientras la pestaña esté abierta.
  }
}

export { favoriteIds };

export const isFavorite = (id) => favoriteIds().includes(id);

export function toggleFavorite(id) {
  persist(isFavorite(id) ? favoriteIds().filter((x) => x !== id) : [id, ...favoriteIds()]);
}
