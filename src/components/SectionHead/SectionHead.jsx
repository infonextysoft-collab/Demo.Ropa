import { A } from "@solidjs/router";
import { Show } from "solid-js";
import { Dynamic } from "solid-js/web";
import Icon from "../Icon/Icon";

function SectionHead(props) {
  return (
    <div class="section-head" classList={{ "section-head--center": props.center }}>
      <div class="section-head__text">
        <Show when={props.eyebrow}>
          <span class="eyebrow">{props.eyebrow}</span>
        </Show>
        <Dynamic component={props.as || "h2"} class={props.as === "h1" ? "h1" : "h2"}>
          {props.title}
        </Dynamic>
        <Show when={props.text}>
          <p class="lead">{props.text}</p>
        </Show>
      </div>

      <Show when={props.action}>
        <A href={props.action.href} class="link-underline">
          {props.action.label}
          <Icon name="arrowRight" />
        </A>
      </Show>
    </div>
  );
}

export default SectionHead;
