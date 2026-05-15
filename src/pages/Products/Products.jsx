import { useParams } from "@solidjs/router";

import ProductGrid from "../../components/ProductGrid/ProductGrid";
import SectionTitle from "../../components/SectionTitle/SectionTitle";
import { categories } from "../../data/categories";

import "./Products.css";

function Products() {
  const params = useParams();

  const categoryName = () => {
    const found = categories.find((category) => category.id === params.categoria);

    if (!params.categoria || !found) {
      return "Catálogo de prendas";
    }

    return found.nombre;
  };

  return (
    <section class="products-page section-padding">
      <div class="page-container">
        <div class="products-page__hero">
          <SectionTitle
            label="Productos"
            title={categoryName()}
            description="Busca, filtra y elige prendas disponibles para consultar tallas, colores y entrega por WhatsApp."
          />
        </div>

        <ProductGrid initialCategory={params.categoria || "todos"} />
      </div>
    </section>
  );
}

export default Products;