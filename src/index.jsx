import { render } from "solid-js/web";
// Estilos base primero: los estilos de cada componente deben poder sobrescribirlos.
import "./index.css";
import App from "./App.jsx";
import { applyBrand, brandId } from "./config/brand";

// Aplica la identidad guardada antes del primer render para evitar parpadeos.
applyBrand(brandId());

render(() => <App />, document.getElementById("root"));
