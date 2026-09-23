import { A } from "@solidjs/router";
import { For, Show } from "solid-js";

import Breadcrumbs from "../../components/Breadcrumbs/Breadcrumbs";
import Icon from "../../components/Icon/Icon";
import ProductCard from "../../components/ProductCard/ProductCard";
import SectionHead from "../../components/SectionHead/SectionHead";

import { getProductById, products } from "../../data/products";
import { favoriteIds } from "../../store/favorites";
import { formatPrice } from "../../utils/format";
import { usePageTitle } from "../../utils/title";
import { createFavoritesWhatsAppLink } from "../../utils/whatsapp";

import "./Favorites.css";

function Favorites() {
  usePageTitle("Favoritos");

  const items = () => favoriteIds().map(getProductById).filter(Boolean);
  const total = () => items().reduce((sum, product) => sum + product.precio, 0);
  const suggestions = products.filter((product) => product.masVendido).slice(0, 4);

  return (
    <div class="container favs page-enter">
      <Breadcrumbs items={[{ label: "Favoritos" }]} />

      <div class="favs__head">
        <h1 class="h1">Tus favoritos</h1>
        <Show when={items().length > 0}>
          <div class="favs__summary">
            <p>
              {items().length} {items().length === 1 ? "prenda" : "prendas"} · {formatPrice(total())}
            </p>
            <a
              class="btn btn--whatsapp"
              href={createFavoritesWhatsAppLink(items())}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon name="whatsapp" />
              Enviar mi lista por WhatsApp
            </a>
          </div>
        </Show>
      </div>

      <Show
        when={items().length > 0}
        fallback={
          <>
            <div class="favs__empty">
              <Icon name="heart" />
              <h2 class="h3">Aún no guardas prendas</h2>
              <p class="muted">
                Toca el corazón en cualquier prenda para guardarla aquí y pedir todo junto después.
              </p>
              <A href="/tienda" class="btn btn--primary">
                Explorar la tienda
              </A>
            </div>

            <section class="favs__suggest">
              <SectionHead title="Para empezar: los más vendidos" />
              <div class="product-grid">
                <For each={suggestions}>{(product) => <ProductCard product={product} />}</For>
              </div>
            </section>
          </>
        }
      >
        <div class="product-grid">
          <For each={items()}>{(product) => <ProductCard product={product} />}</For>
        </div>
      </Show>
    </div>
  );
}

export default Favorites;
