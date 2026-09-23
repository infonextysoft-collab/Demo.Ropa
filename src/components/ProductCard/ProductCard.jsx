import { A } from "@solidjs/router";
import { For, Show } from "solid-js";

import { colorHex } from "../../data/products";
import { setQuickViewProduct } from "../../store/ui";
import { discountPercent, img } from "../../utils/format";
import FavoriteButton from "../FavoriteButton/FavoriteButton";
import PriceTag from "../PriceTag/PriceTag";

import "./ProductCard.css";

function ProductCard(props) {
  const product = () => props.product;
  const href = () => `/producto/${product().slug}`;
  const discount = () => discountPercent(product());

  return (
    <article class="pcard">
      <div class="pcard__media">
        <A href={href()} class="pcard__link" aria-label={product().nombre}>
          <img
            class="pcard__img"
            src={img(product().imagen, { w: 640, ratio: 4 / 3 })}
            alt={product().nombre}
            loading="lazy"
          />
          {/* Segunda vista: acercamiento de la tela/detalle al pasar el cursor */}
          <img
            class="pcard__img pcard__img--alt"
            src={img(product().imagen, {
              w: 640,
              ratio: 4 / 3,
              zoom: { ...product().focus, z: 1.8 },
            })}
            alt=""
            aria-hidden="true"
            loading="lazy"
          />
        </A>

        <div class="pcard__badges">
          <Show when={product().nuevo}>
            <span class="badge">Nuevo</span>
          </Show>
          <Show when={discount() > 0}>
            <span class="badge badge--sale">−{discount()} %</span>
          </Show>
          <Show when={product().estado !== "Disponible"}>
            <span class="badge badge--dark">{product().estado}</span>
          </Show>
        </div>

        <FavoriteButton productId={product().id} class="pcard__fav" />

        <button class="pcard__quick" onClick={() => setQuickViewProduct(product())}>
          Vista rápida
        </button>
      </div>

      <div class="pcard__body">
        <span class="pcard__meta">{product().categoriaNombre}</span>
        <A href={href()} class="pcard__name">
          {product().nombre}
        </A>
        <PriceTag product={product()} />
        <div class="pcard__swatches" aria-label={`Colores: ${product().colores.join(", ")}`}>
          <For each={product().colores}>
            {(color) => <span class="pcard__dot" style={{ "--swatch": colorHex[color] }} title={color} />}
          </For>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
