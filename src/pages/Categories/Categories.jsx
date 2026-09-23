import { A } from "@solidjs/router";
import { For } from "solid-js";

import Breadcrumbs from "../../components/Breadcrumbs/Breadcrumbs";
import Icon from "../../components/Icon/Icon";
import { categories } from "../../data/categories";
import { countByCategory, products } from "../../data/products";
import { img } from "../../utils/format";
import { usePageTitle } from "../../utils/title";

import "./Categories.css";

function Categories() {
  usePageTitle("Categorías");

  return (
    <div class="container page-enter">
      <header class="cats-page__head">
        <Breadcrumbs items={[{ label: "Categorías" }]} />
        <div class="cats-page__row">
          <h1 class="h1">Categorías</h1>
          <p class="lead">
            {products.length} prendas organizadas en {categories.length} categorías. Entra a la que
            buscas y filtra por talla, color y precio.
          </p>
        </div>
      </header>

      <div class="cats-grid">
        <For each={categories}>
          {(category) => (
            <A href={`/tienda/${category.id}`} class="cat-card">
              <div class="media cat-card__media">
                <img src={img(category.imagen, { w: 800, ratio: 1.25 })} alt="" loading="lazy" />
              </div>
              <div class="cat-card__row">
                <h2 class="cat-card__name">{category.nombre}</h2>
                <span class="cat-card__count">{countByCategory(category.id)} prendas</span>
              </div>
              <p>{category.descripcion}</p>
              <span class="link-underline">
                Ver prendas
                <Icon name="arrowRight" />
              </span>
            </A>
          )}
        </For>
      </div>
    </div>
  );
}

export default Categories;
