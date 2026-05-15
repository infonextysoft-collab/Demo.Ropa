import { createMemo, createSignal, For, Show } from "solid-js";
import { products } from "../../data/products";
import ProductCard from "../ProductCard/ProductCard";
import ProductFilters from "../ProductFilters/ProductFilters";
import "./ProductGrid.css";

function ProductGrid(props) {
  const [search, setSearch] = createSignal("");
  const [category, setCategory] = createSignal(props.initialCategory || "todos");
  const [order, setOrder] = createSignal("default");
  const [availability, setAvailability] = createSignal("todos");

  const filteredProducts = createMemo(() => {
    let result = [...products];

    if (props.onlyOffers) {
      result = result.filter((product) => product.oferta);
    }

    if (props.onlyFeatured) {
      result = result.filter((product) => product.destacado);
    }

    if (category() !== "todos") {
      result = result.filter((product) => product.categoria === category());
    }

    if (availability() !== "todos") {
      result = result.filter((product) => product.estado === availability());
    }

    if (search().trim() !== "") {
      const text = search().toLowerCase().trim();

      result = result.filter((product) => {
        return (
          product.nombre.toLowerCase().includes(text) ||
          product.marca.toLowerCase().includes(text) ||
          product.categoriaNombre.toLowerCase().includes(text)
        );
      });
    }

    if (order() === "price-asc") {
      result.sort((a, b) => a.precio - b.precio);
    }

    if (order() === "price-desc") {
      result.sort((a, b) => b.precio - a.precio);
    }

    if (order() === "name-asc") {
      result.sort((a, b) => a.nombre.localeCompare(b.nombre));
    }

    return result;
  });

  return (
    <section class="product-grid-section">
      <Show when={!props.hideFilters}>
        <ProductFilters
          search={search}
          setSearch={setSearch}
          category={category}
          setCategory={setCategory}
          order={order}
          setOrder={setOrder}
          availability={availability}
          setAvailability={setAvailability}
        />
      </Show>

      <div class="product-grid-section__result">
        <p>
          Mostrando <strong>{filteredProducts().length}</strong> prendas
        </p>
      </div>

      <Show
        when={filteredProducts().length > 0}
        fallback={
          <div class="product-grid-section__empty">
            <h3>No se encontraron prendas</h3>
            <p>Intenta cambiar la búsqueda o seleccionar otra categoría.</p>
          </div>
        }
      >
        <div class="product-grid">
          <For each={filteredProducts()}>
            {(product) => <ProductCard product={product} />}
          </For>
        </div>
      </Show>
    </section>
  );
}

export default ProductGrid;