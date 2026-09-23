import { createEffect } from "solid-js";
import { brand } from "../config/brand";

// Título de pestaña por página; se actualiza también al cambiar la identidad de marca.
export function usePageTitle(title) {
  createEffect(() => {
    const text = typeof title === "function" ? title() : title;
    document.title = text
      ? `${text} · ${brand().nombre}`
      : `${brand().nombre} — ${brand().tagline}`;
  });
}

export function normalizeText(text) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
}
