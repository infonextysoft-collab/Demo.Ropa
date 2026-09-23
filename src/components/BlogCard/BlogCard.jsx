import { A } from "@solidjs/router";
import { Show } from "solid-js";

import { formatDate, img } from "../../utils/format";
import "./BlogCard.css";

function BlogCard(props) {
  const post = () => props.post;
  const href = () => `/blog/${post().slug}`;

  return (
    <article
      class="bcard"
      classList={{ "bcard--featured": props.featured, "bcard--row": props.row }}
    >
      <A href={href()} class="media bcard__media" tabindex="-1" aria-hidden="true">
        <img
          src={img(post().imagen, { w: props.featured ? 1400 : 800, ratio: props.featured ? 0.66 : 0.72 })}
          alt=""
          loading="lazy"
        />
      </A>

      <div class="bcard__body">
        <p class="bcard__meta">
          <span class="bcard__cat">{post().categoria}</span>
          <span aria-hidden="true">·</span>
          <time datetime={post().fecha}>{formatDate(post().fecha)}</time>
        </p>

        <h3 class="bcard__title">
          <A href={href()}>{post().titulo}</A>
        </h3>

        <Show when={!props.row}>
          <p class="bcard__excerpt">{post().resumen}</p>
        </Show>

        <span class="bcard__read">{post().lectura} min de lectura</span>
      </div>
    </article>
  );
}

export default BlogCard;
