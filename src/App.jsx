import { Router, Route } from "@solidjs/router";

import Layout from "./components/Layout/Layout";

import Home from "./pages/Home/Home";
import Products from "./pages/Products/Products";
import ProductDetail from "./pages/ProductDetail/ProductDetail";
import HowToOrder from "./pages/HowToOrder/HowToOrder";

import "./App.css";

function App() {
  return (
    <Router
      root={(props) => (
        <Layout>
          {props.children}
        </Layout>
      )}
    >
      <Route path="/" component={Home} />
      <Route path="/productos" component={Products} />
      <Route path="/productos/:id" component={ProductDetail} />
      <Route path="/productos/categoria/:categoria" component={Products} />
      <Route path="/como-pedir" component={HowToOrder} />
    </Router>
  );
}

export default App;