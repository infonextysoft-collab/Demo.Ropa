import { For } from "solid-js";

import { sizeGuide } from "../../data/content";
import { setSizeGuideTab, sizeGuideTab } from "../../store/ui";
import Icon from "../Icon/Icon";
import SizeTable from "./SizeTable";

import "./SizeGuide.css";

const tabs = [
  { id: "ropa", label: "Ropa" },
  { id: "pantalones", label: "Jeans y pantalones" },
  { id: "zapatillas", label: "Zapatillas" },
];

function SizeGuide() {
  const open = () => Boolean(sizeGuideTab());
  const activeTab = () => sizeGuideTab() || "ropa";
  const close = () => setSizeGuideTab(null);

  return (
    <>
      <div class="backdrop" classList={{ "backdrop--open": open() }} onClick={close} />

      <div
        class="modal sizeguide"
        classList={{ "modal--open": open() }}
        role="dialog"
        aria-modal="true"
        aria-labelledby="sizeguide-title"
        inert={open() ? undefined : true}
      >
        <button class="icon-btn modal__close" onClick={close} aria-label="Cerrar guía de tallas">
          <Icon name="close" />
        </button>

        <div class="sizeguide__inner">
          <h2 id="sizeguide-title" class="h2">Guía de tallas</h2>
          <p class="muted">
            Mide sobre ropa ligera y sin ajustar la cinta. Si estás entre dos tallas, elige la mayor
            en prendas rígidas y la menor en prendas con elastano.
          </p>

          <div class="sizeguide__tabs" role="tablist">
            <For each={tabs}>
              {(tab) => (
                <button
                  role="tab"
                  class="chip"
                  classList={{ "chip--active": activeTab() === tab.id }}
                  aria-selected={activeTab() === tab.id}
                  onClick={() => setSizeGuideTab(tab.id)}
                >
                  {tab.label}
                </button>
              )}
            </For>
          </div>

          <SizeTable table={sizeGuide[activeTab()]} />
        </div>
      </div>
    </>
  );
}

export default SizeGuide;
