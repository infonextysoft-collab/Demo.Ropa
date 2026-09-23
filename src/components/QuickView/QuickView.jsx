import { A } from "@solidjs/router";
import { createEffect, createSignal, Show } from "solid-js";

import { quickViewProduct, setQuickViewProduct } from "../../store/ui";
import { img } from "../../utils/format";
import { createProductWhatsAppLink } from "../../utils/whatsapp";
import Icon from "../Icon/Icon";
import PriceTag from "../PriceTag/PriceTag";
import ProductOptions from "../ProductOptions/ProductOptions";
import FavoriteButton from "../FavoriteButton/FavoriteButton";

import "./QuickView.css";

function QuickView() {
  // Se conserva la última prenda para que el contenido no desaparezca durante el cierre.
  const [product, setProduct] = createSignal(null);
  const [color, setColor] = createSignal(null);
  const [size, setSize] = createSignal(null);

  const open = () => Boolean(quickViewProduct());
  const close = () => setQuickViewProduct(null);

  createEffect(() => {
    const next = quickViewProduct();
    if (!next) return;
    setProduct(next);
    setColor(next.colores[0]);
    setSize(next.tallas.length === 1 ? next.tallas[0] : null);
  });

  return (
    <>
      <div class="backdrop" classList={{ "backdrop--open": open() }} onClick={close} />

      <div
        class="modal quickview"
        classList={{ "modal--open": open() }}
        role="dialog"
        aria-modal="true"
        aria-label="Vista rápida"
        inert={open() ? undefined : true}
      >
        <button class="icon-btn modal__close" onClick={close} aria-label="Cerrar vista rápida">
          <Icon name="close" />
        </button>

        <Show when={product()}>
          {(p) => (
            <div class="quickview__grid">
              <div class="media quickview__media">
                <img src={img(p().imagen, { w: 760, ratio: 4 / 3 })} alt={p().nombre} />
              </div>

              <div class="quickview__info">
                <span class="eyebrow">{p().categoriaNombre}</span>
                <h2 class="quickview__title">{p().nombre}</h2>
                <PriceTag product={p()} large />
                <p class="quickview__desc">{p().descripcion}</p>

                <ProductOptions
                  product={p()}
                  color={color}
                  setColor={setColor}
                  size={size}
                  setSize={setSize}
                />

                <div class="quickview__actions">
                  <a
                    class="btn btn--whatsapp"
                    href={createProductWhatsAppLink(p(), { color: color(), talla: size() })}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Icon name="whatsapp" />
                    Pedir por WhatsApp
                  </a>
                  <FavoriteButton productId={p().id} labeled />
                </div>

                <A href={`/producto/${p().slug}`} class="link-underline" onClick={close}>
                  Ver ficha completa
                  <Icon name="arrowRight" />
                </A>
              </div>
            </div>
          )}
        </Show>
      </div>
    </>
  );
}

export default QuickView;
