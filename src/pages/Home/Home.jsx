import { A } from "@solidjs/router";
import { createMemo, createSignal, For, onMount, Show } from "solid-js";

import BlogCard from "../../components/BlogCard/BlogCard";
import Icon from "../../components/Icon/Icon";
import PriceTag from "../../components/PriceTag/PriceTag";
import ProductCard from "../../components/ProductCard/ProductCard";
import SectionHead from "../../components/SectionHead/SectionHead";

import { brand } from "../../config/brand";
import { blogPosts } from "../../data/blog";
import { categories } from "../../data/categories";
import { benefits, heroSlides, instagramImages, shopTheLook, testimonials } from "../../data/content";
import { countByCategory, getProductById, products } from "../../data/products";
import { setQuickViewProduct } from "../../store/ui";
import { formatPrice, img } from "../../utils/format";
import { reveal } from "../../utils/reveal";
import { usePageTitle } from "../../utils/title";
import { createLookWhatsAppLink } from "../../utils/whatsapp";

import "./Home.css";

// Mantiene el import de la directiva `use:reveal`.
reveal;

const productTabs = [
  { id: "nuevos", label: "Novedades", filter: (p) => p.nuevo, href: "/tienda?orden=nuevos" },
  { id: "top", label: "Más vendidos", filter: (p) => p.masVendido, href: "/tienda?orden=populares" },
  { id: "ofertas", label: "Ofertas", filter: (p) => p.precioAnterior, href: "/tienda?oferta=1" },
];

const genreBanners = [
  { id: "mujer", titulo: "Mujer", imagen: "1550614000-4895a10e1bfd" },
  { id: "hombre", titulo: "Hombre", imagen: "1487222477894-8943e31ef7b2" },
];

function Home() {
  usePageTitle();

  /* ---------- Hero ---------- */
  const [slide, setSlide] = createSignal(0);
  const [paused, setPaused] = createSignal(false);
  const [autoplay, setAutoplay] = createSignal(false);

  onMount(() => {
    setAutoplay(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  });

  const nextSlide = () => setSlide((i) => (i + 1) % heroSlides.length);

  /* ---------- Categorías ---------- */
  let categoryScroller;
  const scrollCategories = (direction) =>
    categoryScroller.scrollBy({ left: direction * categoryScroller.clientWidth * 0.75, behavior: "smooth" });

  /* ---------- Pestañas de productos ---------- */
  const [tab, setTab] = createSignal("nuevos");
  const activeTab = () => productTabs.find((t) => t.id === tab());
  const tabProducts = createMemo(() => products.filter(activeTab().filter).slice(0, 8));

  /* ---------- Compra el look ---------- */
  const look = shopTheLook.puntos.map((point) => ({ ...point, product: getProductById(point.productId) }));
  const lookTotal = look.reduce((sum, item) => sum + item.product.precio, 0);
  const [activePoint, setActivePoint] = createSignal(0);

  const genreCount = (id) => products.filter((p) => p.genero === id || p.genero === "unisex").length;

  return (
    <div class="home page-enter">
      {/* HERO */}
      <section
        class="hero"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <h1 class="visually-hidden">
          {brand().nombre} — {brand().tagline}
        </h1>

        <div class="container hero__grid">
          <div class="hero__text">
            <div class="hero__stack">
              <For each={heroSlides}>
                {(item, i) => (
                  <div
                    class="hero__slide"
                    classList={{ "is-active": slide() === i() }}
                    aria-hidden={slide() !== i()}
                    inert={slide() === i() ? undefined : true}
                  >
                    <p class="hero__eyebrow">{item.eyebrow}</p>
                    <h2 class="display hero__title">{item.titulo}</h2>
                    <p class="lead">{item.texto}</p>
                    <div class="hero__actions">
                      <A href={item.cta.href} class="btn btn--primary">
                        {item.cta.label}
                        <Icon name="arrowRight" />
                      </A>
                      <A href="/tienda" class="btn btn--outline">
                        Ver toda la tienda
                      </A>
                    </div>
                  </div>
                )}
              </For>
            </div>

            <div class="hero__controls" role="tablist" aria-label="Colecciones destacadas">
              <For each={heroSlides}>
                {(item, i) => (
                  <button
                    role="tab"
                    class="hero__control"
                    classList={{ "is-active": slide() === i(), "is-paused": paused() }}
                    aria-selected={slide() === i()}
                    onClick={() => setSlide(i())}
                  >
                    <span>{item.eyebrow.split(" · ").pop()}</span>
                    <span class="hero__bar">
                      <span
                        class="hero__bar-fill"
                        classList={{ "is-running": autoplay() && slide() === i() }}
                        onAnimationEnd={nextSlide}
                      />
                    </span>
                  </button>
                )}
              </For>
            </div>
          </div>

          <div class="hero__media" aria-hidden="true">
            <For each={heroSlides}>
              {(item, i) => (
                <div class="hero__images" classList={{ "is-active": slide() === i() }}>
                  <div class="media hero__img hero__img--main">
                    <img
                      src={img(item.imagenes[0], { w: 1000, ratio: 1.3 })}
                      alt=""
                      loading={i() === 0 ? "eager" : "lazy"}
                    />
                  </div>
                  <div class="media hero__img hero__img--small">
                    <img src={img(item.imagenes[1], { w: 600, ratio: 1.25 })} alt="" loading={i() === 0 ? "eager" : "lazy"} />
                  </div>
                </div>
              )}
            </For>
          </div>
        </div>
      </section>

      {/* BENEFICIOS */}
      <section class="benefits" aria-label="Beneficios">
        <div class="container benefits__grid">
          <For each={benefits}>
            {(benefit) => (
              <div class="benefit">
                <Icon name={benefit.icon} />
                <div>
                  <strong>{benefit.titulo}</strong>
                  <span>{benefit.texto}</span>
                </div>
              </div>
            )}
          </For>
        </div>
      </section>

      {/* CATEGORÍAS */}
      <section class="section" use:reveal>
        <div class="container">
          <div class="section-head">
            <div class="section-head__text">
              <span class="eyebrow">Categorías</span>
              <h2 class="h2">Compra por categoría</h2>
            </div>
            <div class="home-cats__nav">
              <A href="/categorias" class="link-underline">
                Ver todas
              </A>
              <button class="icon-btn icon-btn--outline" onClick={() => scrollCategories(-1)} aria-label="Categorías anteriores">
                <Icon name="arrowLeft" />
              </button>
              <button class="icon-btn icon-btn--outline" onClick={() => scrollCategories(1)} aria-label="Más categorías">
                <Icon name="arrowRight" />
              </button>
            </div>
          </div>
        </div>

        <div class="home-cats__scroller" ref={categoryScroller}>
          <For each={categories}>
            {(category) => (
              <A href={`/tienda/${category.id}`} class="home-cat">
                <div class="media home-cat__media">
                  <img src={img(category.imagen, { w: 600, ratio: 4 / 3 })} alt="" loading="lazy" />
                </div>
                <div class="home-cat__info">
                  <strong>{category.nombre}</strong>
                  <span>{countByCategory(category.id)} prendas</span>
                </div>
              </A>
            )}
          </For>
        </div>
      </section>

      {/* PRODUCTOS */}
      <section class="section section--surface" use:reveal>
        <div class="container">
          <div class="section-head">
            <div class="section-head__text">
              <span class="eyebrow">La tienda</span>
              <h2 class="h2">Lo más buscado</h2>
            </div>
            <div class="home-tabs" role="tablist" aria-label="Filtrar productos destacados">
              <For each={productTabs}>
                {(item) => (
                  <button
                    role="tab"
                    class="chip"
                    classList={{ "chip--active": tab() === item.id }}
                    aria-selected={tab() === item.id}
                    onClick={() => setTab(item.id)}
                  >
                    {item.label}
                  </button>
                )}
              </For>
            </div>
          </div>

          <Show when={tab()} keyed>
            <div class="product-grid swap-in">
              <For each={tabProducts()}>{(product) => <ProductCard product={product} />}</For>
            </div>
          </Show>

          <div class="home-more">
            <A href={activeTab().href} class="btn btn--outline">
              Ver todo en {activeTab().label.toLowerCase()}
              <Icon name="arrowRight" />
            </A>
          </div>
        </div>
      </section>

      {/* COMPRA EL LOOK */}
      <section class="section" use:reveal>
        <div class="container look__grid">
          <div class="media look__media">
            <img
              src={img(shopTheLook.imagen, { w: 1000, ratio: 4 / 3 })}
              alt="Look con casaca denim, falda plisada blanca y accesorios"
              loading="lazy"
            />
            <For each={look}>
              {(point, i) => (
                <button
                  class="look__pin"
                  classList={{ "is-active": activePoint() === i() }}
                  style={{ left: `${point.x}%`, top: `${point.y}%` }}
                  onClick={() => setActivePoint(i())}
                  aria-label={`Resaltar ${point.product.nombre}`}
                >
                  <span />
                </button>
              )}
            </For>
          </div>

          <div class="look__info">
            <span class="eyebrow">Inspiración</span>
            <h2 class="h2">{shopTheLook.titulo}</h2>
            <p class="lead">{shopTheLook.texto}</p>

            <ul class="look__list">
              <For each={look}>
                {(item, i) => (
                  <li
                    class="look__item"
                    classList={{ "is-active": activePoint() === i() }}
                    onMouseEnter={() => setActivePoint(i())}
                  >
                    <A href={`/producto/${item.product.slug}`} class="look__link">
                      <div class="media look__thumb">
                        <img src={img(item.product.imagen, { w: 160, ratio: 4 / 3 })} alt="" loading="lazy" />
                      </div>
                      <div class="look__text">
                        <span>{item.product.categoriaNombre}</span>
                        <strong>{item.product.nombre}</strong>
                        <PriceTag product={item.product} />
                      </div>
                    </A>
                    <button
                      class="icon-btn"
                      onClick={() => setQuickViewProduct(item.product)}
                      aria-label={`Vista rápida de ${item.product.nombre}`}
                    >
                      <Icon name="eye" />
                    </button>
                  </li>
                )}
              </For>
            </ul>

            <div class="look__total">
              <span>Look completo</span>
              <strong>{formatPrice(lookTotal)}</strong>
            </div>

            <a
              class="btn btn--whatsapp"
              href={createLookWhatsAppLink(look.map((item) => item.product))}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Icon name="whatsapp" />
              Pedir el look completo
            </a>
          </div>
        </div>
      </section>

      {/* MUJER / HOMBRE */}
      <section class="section--tight home-genres" use:reveal>
        <div class="container genre__grid">
          <For each={genreBanners}>
            {(banner) => (
              <A href={`/tienda?genero=${banner.id}`} class="genre">
                <div class="media genre__media">
                  <img src={img(banner.imagen, { w: 1000, ratio: 1.2 })} alt="" loading="lazy" />
                </div>
                <div class="genre__text">
                  <span class="eyebrow">{genreCount(banner.id)} prendas</span>
                  <h2 class="h2">{banner.titulo}</h2>
                  <span class="link-underline">
                    Comprar ahora
                    <Icon name="arrowRight" />
                  </span>
                </div>
              </A>
            )}
          </For>
        </div>
      </section>

      {/* MARCA */}
      <section class="section section--ink statement" use:reveal>
        <div class="container statement__grid">
          <p class="display statement__quote">Menos prendas. Mejor hechas.</p>
          <div class="statement__side">
            <p class="statement__text">
              {brand().descripcion} Trabajamos con talleres de Lima en lotes pequeños y con telas
              peruanas.
            </p>
            <dl class="statement__stats">
              <div>
                <dt>Prendas en catálogo</dt>
                <dd>{products.length}</dd>
              </div>
              <div>
                <dt>Días para cambios</dt>
                <dd>30</dd>
              </div>
              <div>
                <dt>Horas de envío en Lima</dt>
                <dd>24–48</dd>
              </div>
            </dl>
            <A href="/nosotros" class="link-underline">
              Conoce la marca
              <Icon name="arrowRight" />
            </A>
          </div>
        </div>
      </section>

      {/* BLOG */}
      <section class="section" use:reveal>
        <div class="container">
          <SectionHead
            eyebrow="Blog y novedades"
            title="Historias, guías y lanzamientos"
            action={{ label: "Ir al blog", href: "/blog" }}
          />
          <div class="home-blog__grid">
            <BlogCard post={blogPosts[0]} featured />
            <div class="home-blog__list">
              <For each={blogPosts.slice(1, 4)}>{(post) => <BlogCard post={post} row />}</For>
            </div>
          </div>
        </div>
      </section>

      {/* OPINIONES */}
      <section class="section section--surface" use:reveal>
        <div class="container">
          <SectionHead eyebrow="Opiniones" title="Lo que dicen quienes ya compraron" center />
          <div class="quotes">
            <For each={testimonials}>
              {(item) => (
                <figure class="quote">
                  <p class="quote__stars" aria-label="Calificación: 5 de 5">★★★★★</p>
                  <blockquote>“{item.texto}”</blockquote>
                  <figcaption>
                    <strong>{item.nombre}</strong>
                    <span>
                      {item.ciudad} · compró {item.producto}
                    </span>
                  </figcaption>
                </figure>
              )}
            </For>
          </div>
        </div>
      </section>

      {/* COMUNIDAD */}
      <section class="section--tight insta" use:reveal>
        <div class="container">
          <div class="insta__head">
            <div class="section-head__text">
              <span class="eyebrow">Comunidad</span>
              <h2 class="h2">Síguenos en {brand().instagram}</h2>
            </div>
            <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" class="link-underline">
              <Icon name="instagram" />
              Ir a Instagram
            </a>
          </div>
          <div class="insta__grid">
            <For each={instagramImages}>
              {(id) => (
                <div class="media insta__item">
                  <img src={img(id, { w: 500, ratio: 1 })} alt="" loading="lazy" />
                </div>
              )}
            </For>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
