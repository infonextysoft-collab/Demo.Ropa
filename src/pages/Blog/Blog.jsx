import { createMemo, createSignal, For, Show } from "solid-js";

import BlogCard from "../../components/BlogCard/BlogCard";
import Breadcrumbs from "../../components/Breadcrumbs/Breadcrumbs";
import { blogCategories, blogPosts } from "../../data/blog";
import { usePageTitle } from "../../utils/title";

import "./Blog.css";

function Blog() {
  usePageTitle("Blog y novedades");

  const [category, setCategory] = createSignal("Todos");
  const featured = blogPosts.find((post) => post.destacado);

  const list = createMemo(() =>
    category() === "Todos"
      ? blogPosts.filter((post) => post !== featured)
      : blogPosts.filter((post) => post.categoria === category())
  );

  const countFor = (name) =>
    name === "Todos" ? blogPosts.length : blogPosts.filter((post) => post.categoria === name).length;

  return (
    <div class="page-enter">
      <header class="container blog-head">
        <Breadcrumbs items={[{ label: "Blog" }]} />
        <div class="blog-head__row">
          <h1 class="h1">Blog y novedades</h1>
          <p class="lead">
            Lanzamientos, guías de estilo, tendencias y lo que pasa detrás de cada colección.
          </p>
        </div>
      </header>

      <div class="container">
        <div class="blog-filters" role="tablist" aria-label="Temas del blog">
          <For each={blogCategories}>
            {(name) => (
              <button
                role="tab"
                class="chip"
                classList={{ "chip--active": category() === name }}
                aria-selected={category() === name}
                onClick={() => setCategory(name)}
              >
                {name} <small>{countFor(name)}</small>
              </button>
            )}
          </For>
        </div>
      </div>

      <Show when={category() === "Todos"}>
        <section class="container blog-featured">
          <BlogCard post={featured} featured />
        </section>
      </Show>

      <section class="container blog-list">
        <Show when={category()} keyed>
          <div class="blog-grid swap-in">
            <For each={list()}>{(post) => <BlogCard post={post} />}</For>
          </div>
        </Show>
      </section>
    </div>
  );
}

export default Blog;
