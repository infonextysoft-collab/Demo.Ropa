import { A } from "@solidjs/router";
import { usePageTitle } from "../../utils/title";
import "./NotFound.css";

function NotFound() {
  usePageTitle("Página no encontrada");

  return (
    <section class="container notfound page-enter">
      <p class="display notfound__code" aria-hidden="true">
        404
      </p>
      <h1 class="h2">Esta página se fue de temporada</h1>
      <p class="lead">
        Puede que la prenda o el artículo ya no esté disponible. Te dejamos algunos caminos para seguir.
      </p>
      <div class="notfound__actions">
        <A href="/tienda" class="btn btn--primary">
          Ir a la tienda
        </A>
        <A href="/" class="btn btn--outline">
          Volver al inicio
        </A>
      </div>
    </section>
  );
}

export default NotFound;
