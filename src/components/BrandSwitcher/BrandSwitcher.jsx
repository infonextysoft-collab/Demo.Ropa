import { createSignal, For, Show } from "solid-js";

import { applyBrand, brandId, brandPresets } from "../../config/brand";
import Icon from "../Icon/Icon";

import "./BrandSwitcher.css";

// Panel de la demo comercial: muestra que todo el diseño se adapta a la identidad del cliente.
function BrandSwitcher() {
  const [open, setOpen] = createSignal(false);

  return (
    <div class="bswitch" classList={{ "bswitch--open": open() }}>
      <div class="bswitch__panel" id="bswitch-panel" inert={open() ? undefined : true}>
        <div class="bswitch__head">
          <p class="bswitch__title">Identidad de marca</p>
          <button class="icon-btn" onClick={() => setOpen(false)} aria-label="Cerrar panel">
            <Icon name="close" />
          </button>
        </div>
        <p class="bswitch__text">
          Colores, tipografías, nombre y tono se adaptan a cada marca. Prueba tres estilos sobre la
          misma tienda:
        </p>

        <div class="bswitch__list">
          <For each={Object.values(brandPresets)}>
            {(preset) => (
              <button
                class="bswitch__option"
                classList={{ "bswitch__option--active": brandId() === preset.id }}
                onClick={() => applyBrand(preset.id)}
                aria-pressed={brandId() === preset.id}
              >
                <span
                  class="bswitch__preview"
                  style={{
                    background: preset.tokens["--c-bg"],
                    color: preset.tokens["--c-ink"],
                    "font-family": preset.tokens["--f-display"],
                    "font-weight": preset.tokens["--display-weight"],
                    "font-stretch": preset.tokens["--display-stretch"],
                    "border-radius": preset.tokens["--radius-lg"],
                  }}
                >
                  Aa
                  <i style={{ background: preset.tokens["--c-accent"] }} />
                </span>
                <span class="bswitch__meta">
                  <strong>{preset.nombre}</strong>
                  <small>{preset.etiquetaSwitcher}</small>
                </span>
                <Show when={brandId() === preset.id}>
                  <Icon name="check" class="bswitch__check" />
                </Show>
              </button>
            )}
          </For>
        </div>
      </div>

      <button
        class="bswitch__toggle"
        onClick={() => setOpen(!open())}
        aria-expanded={open()}
        aria-controls="bswitch-panel"
      >
        <Icon name="palette" />
        <span>Probar identidad</span>
      </button>
    </div>
  );
}

export default BrandSwitcher;
