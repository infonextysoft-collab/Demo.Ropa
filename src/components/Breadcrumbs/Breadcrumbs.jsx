import { A } from "@solidjs/router";
import { For, Show } from "solid-js";
import "./Breadcrumbs.css";

function Breadcrumbs(props) {
  return (
    <nav class="crumbs" aria-label="Ruta de navegación">
      <ol>
        <li>
          <A href="/">Inicio</A>
        </li>
        <For each={props.items}>
          {(item) => (
            <li>
              <Show when={item.href} fallback={<span aria-current="page">{item.label}</span>}>
                <A href={item.href}>{item.label}</A>
              </Show>
            </li>
          )}
        </For>
      </ol>
    </nav>
  );
}

export default Breadcrumbs;
