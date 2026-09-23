import { A, useNavigate } from "@solidjs/router";
import { createEffect, createMemo, createSignal, For, Show } from "solid-js";

import { categories } from "../../data/categories";
import { products } from "../../data/products";
import { searchOpen, setSearchOpen } from "../../store/ui";
import { formatPrice, img } from "../../utils/format";
import { normalizeText } from "../../utils/title";
import Icon from "../Icon/Icon";

import "./SearchOverlay.css";

const suggestions = ["Jean", "Polo pima", "Casaca", "Vestido", "Alpaca", "Zapatillas"];

export function matchesSearch(product, term) {
  const haystack = normalizeText(
    `${product.nombre} ${product.categoriaNombre} ${product.material} ${product.fit} ${product.colores.join(" ")} ${product.genero}`
  );
  return normalizeText(term)
    .split(/\s+/)
    .filter(Boolean)
    .every((word) => haystack.includes(word));
}

function SearchOverlay() {
  const navigate = useNavigate();
  const [term, setTerm] = createSignal("");
  let inputRef;

  const matches = createMemo(() => {
    if (term().trim().length < 2) return [];
    return products.filter((product) => matchesSearch(product, term()));
  });

  const matchedCategories = createMemo(() => {
    const text = normalizeText(term().trim());
    if (text.length < 2) return [];
    return categories.filter((c) => normalizeText(c.nombre).includes(text));
  });

  createEffect(() => {
    if (searchOpen()) {
      setTimeout(() => inputRef?.focus(), 80);
    } else {
      setTerm("");
    }
  });

  const close = () => setSearchOpen(false);

  const submit = (event) => {
    event.preventDefault();
    const value = term().trim();
    if (!value) return;
    navigate(`/tienda?q=${encodeURIComponent(value)}`);
    close();
  };

  return (
    <>
      <div class="backdrop" classList={{ "backdrop--open": searchOpen() }} onClick={close} />

      <div
        class="search"
        classList={{ "search--open": searchOpen() }}
        role="dialog"
        aria-modal="true"
        aria-label="Buscar en la tienda"
        inert={searchOpen() ? undefined : true}
      >
        <div class="container">
          <form class="search__form" onSubmit={submit} role="search">
            <Icon name="search" />
            <label for="site-search" class="visually-hidden">
              Buscar prendas
            </label>
            <input
              ref={inputRef}
              id="site-search"
              type="search"
              class="search__input"
              placeholder="Busca por prenda, color o material"
              autocomplete="off"
              value={term()}
              onInput={(e) => setTerm(e.currentTarget.value)}
            />
            <button type="button" class="icon-btn" onClick={close} aria-label="Cerrar búsqueda">
              <Icon name="close" />
            </button>
          </form>

          <div class="search__body">
            <Show
              when={term().trim().length >= 2}
              fallback={
                <div class="search__suggest">
                  <p class="eyebrow">Búsquedas populares</p>
                  <div class="search__chips">
                    <For each={suggestions}>
                      {(word) => (
                        <button type="button" class="chip" onClick={() => setTerm(word)}>
                          {word}
                        </button>
                      )}
                    </For>
                  </div>
                </div>
              }
            >
              <Show when={matchedCategories().length > 0}>
                <div class="search__chips search__chips--cats">
                  <For each={matchedCategories()}>
                    {(category) => (
                      <A href={`/tienda/${category.id}`} class="chip" onClick={close}>
                        {category.nombre}
                        <Icon name="arrowRight" />
                      </A>
                    )}
                  </For>
                </div>
              </Show>

              <Show
                when={matches().length > 0}
                fallback={
                  <p class="search__empty">
                    No encontramos “{term()}”. Prueba con otra palabra o escríbenos por WhatsApp.
                  </p>
                }
              >
                <p class="eyebrow search__count" aria-live="polite">
                  {matches().length} {matches().length === 1 ? "prenda" : "prendas"}
                </p>
                <ul class="search__results">
                  <For each={matches().slice(0, 6)}>
                    {(product) => (
                      <li>
                        <A href={`/producto/${product.slug}`} class="search__result" onClick={close}>
                          <div class="media search__thumb">
                            <img src={img(product.imagen, { w: 160, ratio: 4 / 3 })} alt="" loading="lazy" />
                          </div>
                          <div>
                            <strong>{product.nombre}</strong>
                            <span>
                              {product.categoriaNombre} · {formatPrice(product.precio)}
                            </span>
                          </div>
                        </A>
                      </li>
                    )}
                  </For>
                </ul>
                <button type="submit" class="link-underline search__all" onClick={submit}>
                  Ver los {matches().length} resultados
                  <Icon name="arrowRight" />
                </button>
              </Show>
            </Show>
          </div>
        </div>
      </div>
    </>
  );
}

export default SearchOverlay;
