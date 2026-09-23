import { isFavorite, toggleFavorite } from "../../store/favorites";
import Icon from "../Icon/Icon";
import "./FavoriteButton.css";

function FavoriteButton(props) {
  const active = () => isFavorite(props.productId);

  return (
    <button
      type="button"
      class={`fav ${props.class || ""}`}
      classList={{ "fav--active": active(), "fav--labeled": props.labeled }}
      onClick={() => toggleFavorite(props.productId)}
      aria-pressed={active()}
      aria-label={active() ? "Quitar de favoritos" : "Guardar en favoritos"}
    >
      <Icon name="heart" />
      {props.labeled && <span>{active() ? "Guardado" : "Guardar"}</span>}
    </button>
  );
}

export default FavoriteButton;
