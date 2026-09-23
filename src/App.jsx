import { Router, Route } from "@solidjs/router";

import Layout from "./components/Layout/Layout";

import Home from "./pages/Home/Home";
import Shop from "./pages/Shop/Shop";
import Categories from "./pages/Categories/Categories";
import ProductDetail from "./pages/ProductDetail/ProductDetail";
import Blog from "./pages/Blog/Blog";
import BlogPost from "./pages/BlogPost/BlogPost";
import About from "./pages/About/About";
import Help from "./pages/Help/Help";
import Favorites from "./pages/Favorites/Favorites";
import NotFound from "./pages/NotFound/NotFound";

function App() {
  return (
    <Router root={Layout}>
      <Route path="/" component={Home} />
      <Route path="/tienda" component={Shop} />
      <Route path="/tienda/:categoria" component={Shop} />
      <Route path="/categorias" component={Categories} />
      <Route path="/producto/:slug" component={ProductDetail} />
      <Route path="/blog" component={Blog} />
      <Route path="/blog/:slug" component={BlogPost} />
      <Route path="/nosotros" component={About} />
      <Route path="/ayuda" component={Help} />
      <Route path="/favoritos" component={Favorites} />
      <Route path="*404" component={NotFound} />
    </Router>
  );
}

export default App;
