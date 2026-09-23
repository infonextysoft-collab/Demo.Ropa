import { createSignal, For } from "solid-js";
import Icon from "../Icon/Icon";
import "./Accordion.css";

function Accordion(props) {
  const [openIndex, setOpenIndex] = createSignal(props.defaultOpen ?? -1);

  const toggle = (index) => setOpenIndex(openIndex() === index ? -1 : index);

  return (
    <div class="accordion">
      <For each={props.items}>
        {(item, i) => {
          const isOpen = () => openIndex() === i();
          return (
            <div class="accordion__item" classList={{ "accordion__item--open": isOpen() }}>
              <h3 class="accordion__heading">
                <button class="accordion__trigger" aria-expanded={isOpen()} onClick={() => toggle(i())}>
                  <span>{item.title}</span>
                  <Icon name="plus" />
                </button>
              </h3>
              <div class="accordion__panel" inert={isOpen() ? undefined : true}>
                <div class="accordion__inner">
                  <div class="accordion__content">{item.content}</div>
                </div>
              </div>
            </div>
          );
        }}
      </For>
    </div>
  );
}

export default Accordion;
