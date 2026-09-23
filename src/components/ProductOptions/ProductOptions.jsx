import { For, Show } from "solid-js";

import { colorHex } from "../../data/products";
import { setSizeGuideTab, sizeGuideTabFor } from "../../store/ui";
import Icon from "../Icon/Icon";

import "./ProductOptions.css";

// Selector de color y talla compartido por la vista rápida y la ficha de producto.
function ProductOptions(props) {
  const guideTab = () => sizeGuideTabFor(props.product.categoria);
  const singleSize = () => props.product.tallas.length === 1;

  return (
    <div class="options">
      <div class="options__group" role="group" aria-label="Color">
        <p class="options__label">
          Color: <strong>{props.color()}</strong>
        </p>
        <div class="options__swatches">
          <For each={props.product.colores}>
            {(color) => (
              <button
                type="button"
                class="swatch"
                classList={{ "swatch--active": props.color() === color }}
                style={{ "--swatch": colorHex[color] }}
                onClick={() => props.setColor(color)}
                aria-pressed={props.color() === color}
                aria-label={color}
                title={color}
              >
                <span />
              </button>
            )}
          </For>
        </div>
      </div>

      <Show when={!singleSize()}>
        <div class="options__group" role="group" aria-label="Talla">
          <div class="options__label-row">
            <p class="options__label">
              Talla: <strong>{props.size() || "elige una"}</strong>
            </p>
            <Show when={guideTab()}>
              <button type="button" class="options__guide" onClick={() => setSizeGuideTab(guideTab())}>
                <Icon name="ruler" />
                Guía de tallas
              </button>
            </Show>
          </div>

          <div class="options__sizes">
            <For each={props.product.tallas}>
              {(size) => {
                const soldOut = props.product.agotadas.includes(size);
                return (
                  <button
                    type="button"
                    class="size"
                    classList={{ "size--active": props.size() === size, "size--out": soldOut }}
                    disabled={soldOut}
                    onClick={() => props.setSize(size)}
                    aria-pressed={props.size() === size}
                    aria-label={soldOut ? `Talla ${size}, agotada` : `Talla ${size}`}
                  >
                    {size}
                  </button>
                );
              }}
            </For>
          </div>

          <Show when={props.product.agotadas.length > 0}>
            <p class="options__note">Las tallas tachadas están agotadas. Pregúntanos por su reposición.</p>
          </Show>
        </div>
      </Show>
    </div>
  );
}

export default ProductOptions;
