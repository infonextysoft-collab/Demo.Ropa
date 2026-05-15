import { For } from "solid-js";
import { categories } from "../../data/categories";
import "./ProductFilters.css";

function ProductFilters(props) {
  return (
    <section class="product-filters">
      <div class="product-filters__search">
        <label for="search">Buscar prenda</label>

        <input
          id="search"
          type="text"
          placeholder="Ejemplo: polo, jean, casaca, zapatillas..."
          value={props.search()}
          onInput={(e) => props.setSearch(e.currentTarget.value)}
        />
      </div>

      <div class="product-filters__row">
        <div class="product-filters__group">
          <label>Categoría</label>

          <div class="product-filters__categories">
            <For each={categories}>
              {(category) => (
                <button
                  class={
                    props.category() === category.id
                      ? "product-filters__category product-filters__category--active"
                      : "product-filters__category"
                  }
                  onClick={() => props.setCategory(category.id)}
                >
                  {category.nombre}
                </button>
              )}
            </For>
          </div>
        </div>

        <div class="product-filters__selects">
          <div>
            <label for="order">Ordenar</label>

            <select
              id="order"
              value={props.order()}
              onChange={(e) => props.setOrder(e.currentTarget.value)}
            >
              <option value="default">Recomendados</option>
              <option value="price-asc">Precio menor a mayor</option>
              <option value="price-desc">Precio mayor a menor</option>
              <option value="name-asc">Nombre A-Z</option>
            </select>
          </div>

          <div>
            <label for="availability">Disponibilidad</label>

            <select
              id="availability"
              value={props.availability()}
              onChange={(e) => props.setAvailability(e.currentTarget.value)}
            >
              <option value="todos">Todos</option>
              <option value="Disponible">Disponible</option>
              <option value="Bajo pedido">Bajo pedido</option>
            </select>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProductFilters;