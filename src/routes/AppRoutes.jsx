import { Route } from "@solidjs/router";

import Home from "../pages/Home/Home";
import Products from "../pages/Products/Products";
import ProductDetail from "../pages/ProductDetail/ProductDetail";
import Categories from "../pages/Categories/Categories";
import Offers from "../pages/Offers/Offers";
import HowToOrder from "../pages/HowToOrder/HowToOrder";
import About from "../pages/About/About";
import Contact from "../pages/Contact/Contact";

function AppRoutes() {
  return (
    <>
      <Route path="/" component={Home} />
      <Route path="/productos" component={Products} />
      <Route path="/productos/:id" component={ProductDetail} />
      <Route path="/productos/categoria/:categoria" component={Products} />
      <Route path="/categorias" component={Categories} />
      <Route path="/ofertas" component={Offers} />
      <Route path="/como-pedir" component={HowToOrder} />
      <Route path="/nosotros" component={About} />
      <Route path="/contacto" component={Contact} />
    </>
  );
}

export default AppRoutes;