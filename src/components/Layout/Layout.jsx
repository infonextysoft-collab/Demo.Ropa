import { useLocation } from "@solidjs/router";
import { createEffect, on, onCleanup, onMount, Show } from "solid-js";

import Header from "../Header/Header";
import Footer from "../Footer/Footer";
import QuickView from "../QuickView/QuickView";
import SearchOverlay from "../SearchOverlay/SearchOverlay";
import SizeGuide from "../SizeGuide/SizeGuide";
import BrandSwitcher from "../BrandSwitcher/BrandSwitcher";
import WhatsAppFloat from "../WhatsAppFloat/WhatsAppFloat";

import { SHOW_BRAND_SWITCHER } from "../../config/brand";
import { anyOverlayOpen, closeOverlays } from "../../store/ui";

import "./Layout.css";

function Layout(props) {
  const location = useLocation();

  // Al cambiar de página: volver arriba y cerrar cualquier capa abierta.
  createEffect(
    on(
      () => location.pathname,
      () => {
        window.scrollTo({ top: 0, behavior: "instant" });
        closeOverlays();
      },
      { defer: true }
    )
  );

  createEffect(() => {
    document.body.classList.toggle("is-locked", anyOverlayOpen());
  });

  onMount(() => {
    const onKey = (event) => {
      if (event.key === "Escape") closeOverlays();
    };
    window.addEventListener("keydown", onKey);
    onCleanup(() => window.removeEventListener("keydown", onKey));
  });

  return (
    <div class="layout">
      <a class="skip-link" href="#contenido">
        Saltar al contenido
      </a>

      <Header />

      <main id="contenido" class="layout__main">
        {props.children}
      </main>

      <Footer />

      <WhatsAppFloat />
      <Show when={SHOW_BRAND_SWITCHER}>
        <BrandSwitcher />
      </Show>

      <QuickView />
      <SearchOverlay />
      <SizeGuide />
    </div>
  );
}

export default Layout;
