import { A, useParams, useSearchParams } from "@solidjs/router";
import { createEffect, createMemo, createSignal, For, on, onCleanup, onMount, Show } from "solid-js";

import Breadcrumbs from "../../components/Breadcrumbs/Breadcrumbs";
import Icon from "../../components/Icon/Icon";
import ProductCard from "../../components/ProductCard/ProductCard";
import { matchesSearch } from "../../components/SearchOverlay/SearchOverlay";
import NotFound from "../NotFound/NotFound";

import { categories, genres, getCategory } from "../../data/categories";
import { colorHex, countByCategory, priceRanges, products } from "../../data/products";
import { img } from "../../utils/format";
import { usePageTitle } from "../../utils/title";
import { createHelpWhatsAppLink } from "../../utils/whatsapp";

import "./Shop.css";

const PAGE_SIZE = 12;

const sortOptions = [
  { id: "relevancia", label: "Recomendados" },
  { id: "nuevos", label: "Novedades" },
  { id: "populares", label: "Más vendidos" },
  { id: "precio-asc", label: "Precio: menor a mayor" },
  { id: "precio-desc", label: "Precio: mayor a menor" },
];

const filterKeys = ["q", "genero", "talla", "color", "precio", "oferta", "stock"];

// Orden "recomendado": alterna categorías para que el catálogo se vea variado.
function interleaveByCategory(list) {
  const groups = new Map();
  list.forEach((product) => {
    if (!groups.has(product.categoria)) groups.set(product.categoria, []);
    groups.get(product.categoria).push(product);
  });

  const lanes = [...groups.values()].map((group) =>
    [...group].sort((a, b) => b.masVendido + b.nuevo - (a.masVendido + a.nuevo))
  );

  const result = [];
  for (let i = 0; result.length < list.length; i++) {
    lanes.forEach((lane) => lane[i] && result.push(lane[i]));
  }
  return result;
}

function Shop() {
  const params = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const [visible, setVisible] = createSignal(PAGE_SIZE);
  const [filtersOpen, setFiltersOpen] = createSignal(false);
  const [columns, setColumns] = createSignal(4);

  const category = () => getCategory(params.categoria);
  const validRoute = () => !params.categoria || Boolean(category());

  usePageTitle(() => category()?.nombre || "Tienda");

  // Los filtros viven en la URL: se pueden compartir por WhatsApp y respetan el botón "atrás".
  const filters = {
    q: () => searchParams.q || "",
    genero: () => searchParams.genero || "",
    talla: () => searchParams.talla || "",
    color: () => searchParams.color || "",
    precio: () => searchParams.precio || "",
    orden: () => searchParams.orden || "relevancia",
    oferta: () => searchParams.oferta === "1",
    stock: () => searchParams.stock === "1",
  };

  const setFilter = (key, value) =>
    setSearchParams({ [key]: value }, { replace: true, scroll: false });

  const toggleFilter = (key, value) => setFilter(key, filters[key]() === value ? null : value);

  const clearAll = () =>
    setSearchParams(Object.fromEntries(filterKeys.map((key) => [key, null])), {
      replace: true,
      scroll: false,
    });

  const base = createMemo(() =>
    category() ? products.filter((p) => p.categoria === category().id) : products
  );

  const sizeOptions = createMemo(() => [...new Set(base().flatMap((p) => p.tallas))]);
  const colorOptions = createMemo(() => [...new Set(base().flatMap((p) => p.colores))]);

  const filtered = createMemo(() => {
    let list = base();

    if (filters.q()) list = list.filter((p) => matchesSearch(p, filters.q()));
    if (filters.genero()) list = list.filter((p) => p.genero === filters.genero() || p.genero === "unisex");
    if (filters.talla()) list = list.filter((p) => p.tallas.includes(filters.talla()) && !p.agotadas.includes(filters.talla()));
    if (filters.color()) list = list.filter((p) => p.colores.includes(filters.color()));
    if (filters.precio()) {
      const range = priceRanges.find((r) => r.id === filters.precio());
      if (range) list = list.filter((p) => p.precio >= range.min && p.precio <= range.max);
    }
    if (filters.oferta()) list = list.filter((p) => p.precioAnterior);
    if (filters.stock()) list = list.filter((p) => p.estado !== "Preventa");

    const sorted = [...list];
    switch (filters.orden()) {
      case "nuevos":
        return sorted.sort((a, b) => b.nuevo - a.nuevo || b.id - a.id);
      case "populares":
        return sorted.sort((a, b) => b.masVendido - a.masVendido || a.id - b.id);
      case "precio-asc":
        return sorted.sort((a, b) => a.precio - b.precio);
      case "precio-desc":
        return sorted.sort((a, b) => b.precio - a.precio);
      default:
        return interleaveByCategory(sorted);
    }
  });

  createEffect(on(filtered, () => setVisible(PAGE_SIZE), { defer: true }));

  const activeFilters = createMemo(() => {
    const items = [];
    if (filters.q()) items.push({ key: "q", label: `“${filters.q()}”` });
    if (filters.genero()) items.push({ key: "genero", label: genres.find((g) => g.id === filters.genero())?.nombre });
    if (filters.talla()) items.push({ key: "talla", label: `Talla ${filters.talla()}` });
    if (filters.color()) items.push({ key: "color", label: filters.color() });
    if (filters.precio()) items.push({ key: "precio", label: priceRanges.find((r) => r.id === filters.precio())?.nombre });
    if (filters.oferta()) items.push({ key: "oferta", label: "En oferta" });
    if (filters.stock()) items.push({ key: "stock", label: "Entrega inmediata" });
    return items;
  });

  const title = () => {
    if (filters.q()) return `Resultados para “${filters.q()}”`;
    if (category()) return category().nombre;
    const genre = genres.find((g) => g.id === filters.genero());
    return genre ? `Tienda ${genre.nombre.toLowerCase()}` : "Tienda";
  };

  const description = () =>
    category()?.descripcion ||
    "Toda la colección en un solo lugar. Filtra por categoría, talla, color y precio para encontrar tu prenda.";

  const genreQuery = () => (filters.genero() ? `?genero=${filters.genero()}` : "");

  // Panel de filtros en móvil: bloquea el scroll y se cierra con Escape.
  createEffect(() => document.body.classList.toggle("is-locked", filtersOpen()));
  onMount(() => {
    const onKey = (event) => event.key === "Escape" && setFiltersOpen(false);
    window.addEventListener("keydown", onKey);
    onCleanup(() => {
      window.removeEventListener("keydown", onKey);
      document.body.classList.remove("is-locked");
    });
  });

  return (
    <Show when={validRoute()} fallback={<NotFound />}>
      <div class="page-enter">
        <section class="shop-head">
          <div class="container">
            <Breadcrumbs
              items={
                category()
                  ? [{ label: "Tienda", href: "/tienda" }, { label: category().nombre }]
                  : [{ label: "Tienda" }]
              }
            />

            <div class="shop-head__grid" classList={{ "shop-head__grid--media": Boolean(category()) }}>
              <div class="shop-head__text">
                <h1 class="h1">{title()}</h1>
                <p class="lead">{description()}</p>
              </div>
              <Show when={category()}>
                {(current) => (
                  <div class="media shop-head__media">
                    <img src={img(current().imagen, { w: 1000, ratio: 0.56 })} alt="" />
                  </div>
                )}
              </Show>
            </div>

            <nav class="shop-cats" aria-label="Categorías">
              <A href={`/tienda${genreQuery()}`} class="chip" classList={{ "chip--active": !params.categoria }}>
                Todo <small>{products.length}</small>
              </A>
              <For each={categories}>
                {(item) => (
                  <A
                    href={`/tienda/${item.id}${genreQuery()}`}
                    class="chip"
                    classList={{ "chip--active": params.categoria === item.id }}
                  >
                    {item.nombre} <small>{countByCategory(item.id)}</small>
                  </A>
                )}
              </For>
            </nav>
          </div>
        </section>

        <div class="container shop">
          <div class="backdrop shop__backdrop" classList={{ "backdrop--open": filtersOpen() }} onClick={() => setFiltersOpen(false)} />

          {/* FILTROS */}
          <aside class="filters" classList={{ "filters--open": filtersOpen() }} aria-label="Filtros">
            <div class="filters__head">
              <p class="h3">Filtros</p>
              <button class="icon-btn" onClick={() => setFiltersOpen(false)} aria-label="Cerrar filtros">
                <Icon name="close" />
              </button>
            </div>

            <div class="filters__group">
              <p class="filters__title">Para</p>
              <div class="filters__chips">
                <button class="chip" classList={{ "chip--active": !filters.genero() }} onClick={() => setFilter("genero", null)}>
                  Todos
                </button>
                <For each={genres}>
                  {(genre) => (
                    <button
                      class="chip"
                      classList={{ "chip--active": filters.genero() === genre.id }}
                      onClick={() => toggleFilter("genero", genre.id)}
                    >
                      {genre.nombre}
                    </button>
                  )}
                </For>
              </div>
            </div>

            <div class="filters__group">
              <p class="filters__title">Talla</p>
              <div class="filters__sizes">
                <For each={sizeOptions()}>
                  {(size) => (
                    <button
                      class="filters__size"
                      classList={{ "is-active": filters.talla() === size }}
                      onClick={() => toggleFilter("talla", size)}
                      aria-pressed={filters.talla() === size}
                    >
                      {size}
                    </button>
                  )}
                </For>
              </div>
            </div>

            <div class="filters__group">
              <p class="filters__title">Color</p>
              <div class="filters__colors">
                <For each={colorOptions()}>
                  {(color) => (
                    <button
                      class="filters__color"
                      classList={{ "is-active": filters.color() === color }}
                      onClick={() => toggleFilter("color", color)}
                      aria-pressed={filters.color() === color}
                    >
                      <span style={{ "--swatch": colorHex[color] }} />
                      {color}
                    </button>
                  )}
                </For>
              </div>
            </div>

            <div class="filters__group">
              <p class="filters__title">Precio</p>
              <div class="filters__options">
                <For each={priceRanges}>
                  {(range) => (
                    <button
                      class="filters__option"
                      classList={{ "is-active": (filters.precio() || "todos") === range.id }}
                      onClick={() => setFilter("precio", range.id === "todos" ? null : range.id)}
                      aria-pressed={(filters.precio() || "todos") === range.id}
                    >
                      {range.nombre}
                    </button>
                  )}
                </For>
              </div>
            </div>

            <div class="filters__group">
              <label class="filters__toggle">
                En oferta
                <input
                  type="checkbox"
                  checked={filters.oferta()}
                  onChange={(e) => setFilter("oferta", e.currentTarget.checked ? "1" : null)}
                />
              </label>
              <label class="filters__toggle">
                Entrega inmediata
                <input
                  type="checkbox"
                  checked={filters.stock()}
                  onChange={(e) => setFilter("stock", e.currentTarget.checked ? "1" : null)}
                />
              </label>
            </div>

            <div class="filters__foot">
              <button class="btn btn--outline" onClick={clearAll}>
                Limpiar
              </button>
              <button class="btn btn--primary" onClick={() => setFiltersOpen(false)}>
                Ver {filtered().length}
              </button>
            </div>
          </aside>

          {/* LISTADO */}
          <div class="shop__content">
            <div class="shop__toolbar">
              <button class="btn btn--outline shop__filter-btn" onClick={() => setFiltersOpen(true)}>
                <Icon name="filter" />
                Filtros
                <Show when={activeFilters().length > 0}>
                  <span class="shop__filter-count">{activeFilters().length}</span>
                </Show>
              </button>

              <p class="shop__count" aria-live="polite">
                <strong>{filtered().length}</strong> {filtered().length === 1 ? "prenda" : "prendas"}
              </p>

              <div class="shop__tools">
                <label for="shop-sort" class="visually-hidden">
                  Ordenar por
                </label>
                <select
                  id="shop-sort"
                  class="field shop__sort"
                  onChange={(e) => setFilter("orden", e.currentTarget.value === "relevancia" ? null : e.currentTarget.value)}
                >
                  <For each={sortOptions}>
                    {(option) => (
                      <option value={option.id} selected={filters.orden() === option.id}>
                        {option.label}
                      </option>
                    )}
                  </For>
                </select>

                <div class="shop__density" role="group" aria-label="Tamaño de las fotos">
                  <button
                    class="icon-btn"
                    classList={{ "is-active": columns() === 3 }}
                    onClick={() => setColumns(3)}
                    aria-pressed={columns() === 3}
                    aria-label="Fotos grandes"
                  >
                    <Icon name="grid2" />
                  </button>
                  <button
                    class="icon-btn"
                    classList={{ "is-active": columns() === 4 }}
                    onClick={() => setColumns(4)}
                    aria-pressed={columns() === 4}
                    aria-label="Fotos compactas"
                  >
                    <Icon name="grid3" />
                  </button>
                </div>
              </div>
            </div>

            <Show when={activeFilters().length > 0}>
              <div class="shop__active">
                <For each={activeFilters()}>
                  {(item) => (
                    <button class="shop__pill" onClick={() => setFilter(item.key, null)} aria-label={`Quitar filtro ${item.label}`}>
                      {item.label}
                      <Icon name="close" />
                    </button>
                  )}
                </For>
                <button class="shop__clear" onClick={clearAll}>
                  Limpiar todo
                </button>
              </div>
            </Show>

            <Show
              when={filtered().length > 0}
              fallback={
                <div class="shop__empty">
                  <h2 class="h3">No encontramos prendas con esos filtros</h2>
                  <p class="muted">
                    Prueba quitando algún filtro o escríbenos: podemos conseguirte la talla o el color que buscas.
                  </p>
                  <div class="shop__empty-actions">
                    <button class="btn btn--primary" onClick={clearAll}>
                      Limpiar filtros
                    </button>
                    <a
                      class="btn btn--outline"
                      href={createHelpWhatsAppLink("encontrar una prenda")}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Consultar por WhatsApp
                    </a>
                  </div>
                </div>
              }
            >
              <div class="product-grid" style={{ "--cols": columns() }}>
                <For each={filtered().slice(0, visible())}>{(product) => <ProductCard product={product} />}</For>
              </div>

              <div class="shop__more">
                <p>
                  Has visto {Math.min(visible(), filtered().length)} de {filtered().length} prendas
                </p>
                <div class="shop__progress" aria-hidden="true">
                  <span style={{ width: `${Math.min(visible() / filtered().length, 1) * 100}%` }} />
                </div>
                <Show when={visible() < filtered().length}>
                  <button class="btn btn--outline" onClick={() => setVisible((v) => v + PAGE_SIZE)}>
                    Cargar más prendas
                  </button>
                </Show>
              </div>
            </Show>
          </div>
        </div>
      </div>
    </Show>
  );
}

export default Shop;
