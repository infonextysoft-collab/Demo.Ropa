import { Show } from "solid-js";
import { discountPercent, formatPrice } from "../../utils/format";
import "./PriceTag.css";

function PriceTag(props) {
  const discount = () => discountPercent(props.product);

  return (
    <div class="price" classList={{ "price--sale": discount() > 0, "price--large": props.large }}>
      <strong>{formatPrice(props.product.precio)}</strong>
      <Show when={props.product.precioAnterior}>
        <s aria-label="Precio anterior">{formatPrice(props.product.precioAnterior)}</s>
        <Show when={props.large}>
          <span class="badge badge--sale">Ahorras {discount()} %</span>
        </Show>
      </Show>
    </div>
  );
}

export default PriceTag;
