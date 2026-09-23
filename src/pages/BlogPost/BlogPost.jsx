import { A, useParams } from "@solidjs/router";
import { For, Match, Show, Switch } from "solid-js";

import BlogCard from "../../components/BlogCard/BlogCard";
import Breadcrumbs from "../../components/Breadcrumbs/Breadcrumbs";
import Icon from "../../components/Icon/Icon";
import PriceTag from "../../components/PriceTag/PriceTag";
import SectionHead from "../../components/SectionHead/SectionHead";
import NotFound from "../NotFound/NotFound";

import { blogPosts, getPostBySlug } from "../../data/blog";
import { getProductById } from "../../data/products";
import { formatDate, img } from "../../utils/format";
import { usePageTitle } from "../../utils/title";
import { createHelpWhatsAppLink } from "../../utils/whatsapp";

import "./BlogPost.css";

function BlogPost() {
  const params = useParams();
  const post = () => getPostBySlug(params.slug);

  usePageTitle(() => post()?.titulo || "Artículo no encontrado");

  const featuredProducts = () => (post()?.productos || []).map(getProductById).filter(Boolean);
  const morePosts = () => blogPosts.filter((item) => item.slug !== params.slug).slice(0, 3);

  return (
    <Show when={post()} fallback={<NotFound />}>
      {(p) => (
        <article class="post page-enter">
          <header class="container post__head">
            <Breadcrumbs items={[{ label: "Blog", href: "/blog" }, { label: p().categoria }]} />
            <p class="post__cat">{p().categoria}</p>
            <h1 class="h1 post__title">{p().titulo}</h1>
            <p class="lead">{p().resumen}</p>
            <p class="post__byline">
              Por {p().autor} · <time datetime={p().fecha}>{formatDate(p().fecha)}</time> · {p().lectura} min de lectura
            </p>
          </header>

          <div class="container">
            <div class="media post__hero">
              <img src={img(p().imagen, { w: 1800, ratio: 0.5 })} alt="" />
            </div>
          </div>

          <div class="container post__layout">
            <div class="post__body">
              <For each={p().contenido}>
                {(block) => (
                  <Switch>
                    <Match when={block.tipo === "p"}>
                      <p>{block.texto}</p>
                    </Match>
                    <Match when={block.tipo === "h2"}>
                      <h2>{block.texto}</h2>
                    </Match>
                    <Match when={block.tipo === "quote"}>
                      <blockquote>{block.texto}</blockquote>
                    </Match>
                    <Match when={block.tipo === "list"}>
                      <ul>
                        <For each={block.items}>{(item) => <li>{item}</li>}</For>
                      </ul>
                    </Match>
                    <Match when={block.tipo === "image"}>
                      <figure>
                        <div class="media">
                          <img src={img(block.id, { w: 1200, ratio: 0.66 })} alt={block.caption} loading="lazy" />
                        </div>
                        <figcaption>{block.caption}</figcaption>
                      </figure>
                    </Match>
                  </Switch>
                )}
              </For>

              <div class="post__cta">
                <p class="h3">¿Te ayudamos a armar tu outfit?</p>
                <p class="muted">
                  Cuéntanos qué buscas y un asesor te recomienda prendas y tallas por WhatsApp.
                </p>
                <a
                  class="btn btn--whatsapp"
                  href={createHelpWhatsAppLink(`armar un outfit (leí “${p().titulo}”)`)}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon name="whatsapp" />
                  Hablar con un asesor
                </a>
              </div>
            </div>

            <Show when={featuredProducts().length > 0}>
              <aside class="post__aside" aria-label="Productos del artículo">
                <p class="eyebrow">Compra lo que viste</p>
                <ul>
                  <For each={featuredProducts()}>
                    {(product) => (
                      <li>
                        <A href={`/producto/${product.slug}`} class="post__product">
                          <div class="media">
                            <img src={img(product.imagen, { w: 180, ratio: 4 / 3 })} alt="" loading="lazy" />
                          </div>
                          <div>
                            <strong>{product.nombre}</strong>
                            <PriceTag product={product} />
                          </div>
                        </A>
                      </li>
                    )}
                  </For>
                </ul>
              </aside>
            </Show>
          </div>

          <section class="section section--surface">
            <div class="container">
              <SectionHead title="Sigue leyendo" action={{ label: "Ver todo el blog", href: "/blog" }} />
              <div class="blog-grid">
                <For each={morePosts()}>{(item) => <BlogCard post={item} />}</For>
              </div>
            </div>
          </section>
        </article>
      )}
    </Show>
  );
}

export default BlogPost;
