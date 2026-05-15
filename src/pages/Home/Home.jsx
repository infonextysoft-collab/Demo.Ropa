import { A } from "@solidjs/router";
import { For } from "solid-js";

import ProductGrid from "../../components/ProductGrid/ProductGrid";
import SectionTitle from "../../components/SectionTitle/SectionTitle";
import WhatsAppButton from "../../components/WhatsAppButton/WhatsAppButton";
import { categories } from "../../data/categories";

import "./Home.css";

function Home() {
  const featuredCategories = categories.filter(
    (category) => category.id !== "todos"
  );

  const categoryImages = {
    polos:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80",
    camisas:
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=900&q=80",
    jeans:
      "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=900&q=80",
    casacas:
      "https://images.unsplash.com/photo-1543076447-215ad9ba6923?auto=format&fit=crop&w=900&q=80",
    zapatillas:
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=900&q=80",
    accesorios:
      "https://images.unsplash.com/photo-1521369909029-2afed882baee?auto=format&fit=crop&w=900&q=80",
  };

  return (
    <div class="home">
      <section class="home-hero">
        <div class="home-hero__container">
          <div class="home-hero__content fade-up">
            <span class="home-hero__label">Nueva temporada disponible</span>

            <h1>Ropa urbana y casual para vestir con estilo todos los días</h1>

            <p>
              Explora prendas seleccionadas, revisa precios y consulta
              disponibilidad directamente por WhatsApp.
            </p>

            <div class="home-hero__actions">
              <A href="/productos" class="btn btn-secondary">
                Ver prendas
              </A>

              <WhatsAppButton>Consultar por WhatsApp</WhatsAppButton>
            </div>
          </div>

          <div class="home-hero__image fade-up">
            <img
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1000&q=80"
              alt="Moda urbana"
            />

            <div class="home-hero__card">
              <strong>Desde S/ 35.00</strong>
              <span>Prendas seleccionadas</span>
            </div>
          </div>
        </div>
      </section>

      <section class="home-categories section-padding">
        <div class="page-container">
          <SectionTitle
            label="Categorías"
            title="Compra por tipo de prenda"
            description="Encuentra rápidamente polos, camisas, jeans, casacas, zapatillas y accesorios disponibles."
            center
          />

          <div class="home-categories__grid">
            <For each={featuredCategories}>
              {(category) => (
                <A
                  href={`/productos/categoria/${category.id}`}
                  class="home-categories__card"
                >
                  <img
                    src={categoryImages[category.id]}
                    alt={category.nombre}
                  />

                  <div class="home-categories__overlay">
                    <h3>{category.nombre}</h3>
                    <span>Ver prendas</span>
                  </div>
                </A>
              )}
            </For>
          </div>
        </div>
      </section>

      <section class="home-products section-padding">
        <div class="page-container">
          <div class="home-products__header">
            <SectionTitle
              label="Destacados"
              title="Prendas recomendadas"
              description="Una selección de prendas populares para armar outfits casuales, urbanos y modernos."
            />

            <A href="/productos" class="home-products__link">
              Ver catálogo completo
            </A>
          </div>

          <ProductGrid onlyFeatured hideFilters />
        </div>
      </section>

      <section class="home-steps section-padding">
        <div class="page-container">
          <SectionTitle
            label="Pedidos"
            title="Compra fácil por WhatsApp"
            description="Elige la prenda que te interesa y coordina tallas, colores, stock, pago y entrega directamente con el vendedor."
            center
          />

          <div class="home-steps__grid">
            <div class="home-steps__item">
              <span>01</span>
              <h3>Elige una prenda</h3>
              <p>
                Revisa el catálogo, filtra por categoría y encuentra el producto
                que te interesa.
              </p>
            </div>

            <div class="home-steps__item">
              <span>02</span>
              <h3>Consulta por WhatsApp</h3>
              <p>
                Presiona el botón de WhatsApp para preguntar por disponibilidad,
                talla o color.
              </p>
            </div>

            <div class="home-steps__item">
              <span>03</span>
              <h3>Coordina tu pedido</h3>
              <p>
                Confirma el precio, método de pago, entrega o recojo con
                atención personalizada.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;