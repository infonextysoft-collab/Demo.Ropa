import { useParams } from "@solidjs/router";
import { createEffect, createMemo, createSignal, For, on, Show } from "solid-js";

import Accordion from "../../components/Accordion/Accordion";
import Breadcrumbs from "../../components/Breadcrumbs/Breadcrumbs";
import FavoriteButton from "../../components/FavoriteButton/FavoriteButton";
import Icon from "../../components/Icon/Icon";
import PriceTag from "../../components/PriceTag/PriceTag";
import ProductCard from "../../components/ProductCard/ProductCard";
import ProductOptions from "../../components/ProductOptions/ProductOptions";
import SectionHead from "../../components/SectionHead/SectionHead";
import NotFound from "../NotFound/NotFound";

import { getProductById, getProductBySlug, products } from "../../data/products";
import { pushRecent, recentIds } from "../../store/ui";
import { discountPercent, img } from "../../utils/format";
import { usePageTitle } from "../../utils/title";
import { createProductWhatsAppLink } from "../../utils/whatsapp";

import "./ProductDetail.css";

const stockCopy = {
  Disponible: "En stock · envío en 24–48 h",
  "Últimas unidades": "Últimas unidades disponibles",
  Preventa: "Preventa · entrega en 15 días",
};

function ProductDetail() {
  const params = useParams();
  const product = () => getProductBySlug(params.slug);

  const [color, setColor] = createSignal(null);
  const [size, setSize] = createSignal(null);
  const [activeImage, setActiveImage] = createSignal(0);

  usePageTitle(() => product()?.nombre || "Prenda no encontrada");

  createEffect(
    on(product, (current) => {
      if (!current) return;
      setColor(current.colores[0]);
      setSize(current.tallas.length === 1 ? current.tallas[0] : null);
      setActiveImage(0);
      pushRecent(current.id);
    })
  );

  // Galería: foto completa + acercamientos del mismo producto (detalle y textura).
  const gallery = createMemo(() => {
    const p = product();
    if (!p) return [];
    const { x, y } = p.focus;
    return [
      { src: img(p.imagen, { w: 1100, ratio: 4 / 3 }), alt: p.nombre },
      { src: img(p.imagen, { w: 1100, ratio: 4 / 3, zoom: { x, y, z: 1.6 } }), alt: `${p.nombre}, detalle` },
      { src: img(p.imagen, { w: 1100, ratio: 4 / 3, zoom: { x, y: Math.min(y + 0.12, 0.8), z: 2.2 } }), alt: `${p.nombre}, textura de la tela` },
    ];
  });

  const stepImage = (direction) =>
    setActiveImage((i) => (i + direction + gallery().length) % gallery().length);

  const related = createMemo(() =>
    products.filter((p) => p.categoria === product()?.categoria && p.id !== product()?.id).slice(0, 4)
  );

  const completeLook = createMemo(() => {
    const current = product();
    if (!current) return [];
    return products
      .filter(
        (p) =>
          p.categoria !== current.categoria &&
          p.masVendido &&
          (p.genero === current.genero || p.genero === "unisex" || current.genero === "unisex")
      )
      .slice(0, 4);
  });

  const recent = createMemo(() =>
    recentIds()
      .filter((id) => id !== product()?.id)
      .map(getProductById)
      .slice(0, 4)
  );

  return (
    <Show when={product()} fallback={<NotFound />}>
      {(p) => (
        <div class="pdp page-enter">
          <div class="container">
            <Breadcrumbs
              items={[
                { label: "Tienda", href: "/tienda" },
                { label: p().categoriaNombre, href: `/tienda/${p().categoria}` },
                { label: p().nombre },
              ]}
            />

            <div class="pdp__grid">
              {/* Galería */}
              <div class="pdp__gallery">
                <div class="pdp__thumbs" role="tablist" aria-label="Fotos del producto">
                  <For each={gallery()}>
                    {(image, i) => (
                      <button
                        role="tab"
                        class="pdp__thumb"
                        classList={{ "is-active": activeImage() === i() }}
                        aria-selected={activeImage() === i()}
                        aria-label={`Ver foto ${i() + 1}`}
                        onClick={() => setActiveImage(i())}
                      >
                        <img src={image.src.replace("w=1100", "w=200").replace(/h=\d+/, "h=267")} alt="" />
                      </button>
                    )}
                  </For>
                </div>

                <div class="pdp__main">
                  <For each={gallery()}>
                    {(image, i) => (
                      <img
                        src={image.src}
                        alt={image.alt}
                        classList={{ "is-active": activeImage() === i() }}
                        aria-hidden={activeImage() !== i()}
                        loading={i() === 0 ? "eager" : "lazy"}
                      />
                    )}
                  </For>

                  <div class="pdp__badges">
                    <Show when={p().nuevo}>
                      <span class="badge">Nuevo</span>
                    </Show>
                    <Show when={discountPercent(p()) > 0}>
                      <span class="badge badge--sale">−{discountPercent(p())} %</span>
                    </Show>
                  </div>

                  <div class="pdp__arrows">
                    <button class="pdp__arrow" onClick={() => stepImage(-1)} aria-label="Foto anterior">
                      <Icon name="arrowLeft" />
                    </button>
                    <button class="pdp__arrow" onClick={() => stepImage(1)} aria-label="Foto siguiente">
                      <Icon name="arrowRight" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Información */}
              <div class="pdp__info">
                <div class="pdp__top">
                  <span>{p().categoriaNombre}</span>
                  <span>Código {p().sku}</span>
                </div>

                <h1 class="h1 pdp__title">{p().nombre}</h1>
                <PriceTag product={p()} large />

                <p
                  class="pdp__stock"
                  classList={{
                    "pdp__stock--low": p().estado === "Últimas unidades",
                    "pdp__stock--pre": p().estado === "Preventa",
                  }}
                >
                  <span class="pdp__dot" />
                  {stockCopy[p().estado]}
                </p>

                <p class="pdp__desc">{p().descripcion}</p>

                <ProductOptions product={p()} color={color} setColor={setColor} size={size} setSize={setSize} />

                <div class="pdp__actions">
                  <a
                    class="btn btn--whatsapp"
                    href={createProductWhatsAppLink(p(), { color: color(), talla: size() })}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Icon name="whatsapp" />
                    Pedir por WhatsApp
                  </a>
                  <FavoriteButton productId={p().id} labeled />
                </div>

                <Show when={!size()}>
                  <p class="pdp__hint">Elige tu talla y la incluimos en el mensaje para agilizar tu pedido.</p>
                </Show>

                <ul class="pdp__trust">
                  <li>
                    <Icon name="truck" />
                    Envío gratis en Lima por compras desde S/ 199
                  </li>
                  <li>
                    <Icon name="refresh" />
                    Cambios de talla gratis hasta 30 días
                  </li>
                  <li>
                    <Icon name="card" />
                    Yape, Plin, transferencia o tarjeta
                  </li>
                </ul>

                <Accordion
                  defaultOpen={0}
                  items={[
                    {
                      title: "Detalles de la prenda",
                      content: (
                        <ul>
                          <For each={p().detalles}>{(detail) => <li>{detail}</li>}</For>
                        </ul>
                      ),
                    },
                    { title: "Material y cuidado", content: p().cuidado },
                    {
                      title: "Envíos y cambios",
                      content:
                        "Lima Metropolitana: 24–48 h hábiles. Provincias: 2–5 días hábiles vía Shalom u Olva. Puedes cambiar talla o modelo dentro de los 30 días con la prenda sin uso y con etiquetas.",
                    },
                  ]}
                />
              </div>
            </div>
          </div>

          <Show when={completeLook().length > 0}>
            <section class="section section--surface">
              <div class="container">
                <SectionHead eyebrow="Combínalo" title="Completa el look" />
                <div class="product-grid">
                  <For each={completeLook()}>{(item) => <ProductCard product={item} />}</For>
                </div>
              </div>
            </section>
          </Show>

          <Show when={related().length > 0}>
            <section class="section">
              <div class="container">
                <SectionHead
                  eyebrow={p().categoriaNombre}
                  title="También te puede gustar"
                  action={{ label: "Ver categoría", href: `/tienda/${p().categoria}` }}
                />
                <div class="product-grid">
                  <For each={related()}>{(item) => <ProductCard product={item} />}</For>
                </div>
              </div>
            </section>
          </Show>

          <Show when={recent().length > 0}>
            <section class="section section--tight pdp__recent">
              <div class="container">
                <SectionHead title="Vistos recientemente" />
                <div class="product-grid">
                  <For each={recent()}>{(item) => <ProductCard product={item} />}</For>
                </div>
              </div>
            </section>
          </Show>
        </div>
      )}
    </Show>
  );
}

export default ProductDetail;
