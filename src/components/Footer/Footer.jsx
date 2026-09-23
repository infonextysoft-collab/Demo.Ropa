import { A } from "@solidjs/router";
import { createSignal, For, Show } from "solid-js";

import { brand } from "../../config/brand";
import { categories } from "../../data/categories";
import { createGeneralWhatsAppLink } from "../../utils/whatsapp";
import Icon from "../Icon/Icon";

import "./Footer.css";

function Footer() {
  const [email, setEmail] = createSignal("");
  const [subscribed, setSubscribed] = createSignal(false);

  const emailDomain = () => `${brand().nombre.toLowerCase().replace(/[^a-z]/g, "")}.pe`;

  const onSubscribe = (event) => {
    event.preventDefault();
    // Demo: no se envía nada, solo se confirma la suscripción en pantalla.
    setSubscribed(true);
  };

  return (
    <footer class="footer">
      <section class="footer__newsletter">
        <div class="container footer__newsletter-inner">
          <div>
            <h2 class="h2">10 % en tu primera compra</h2>
            <p class="footer__newsletter-text">
              Suscríbete y recibe primero los lanzamientos, preventas y artículos del blog.
            </p>
          </div>

          <Show
            when={!subscribed()}
            fallback={
              <p class="footer__success" role="status">
                <Icon name="check" />
                Listo. Tu código <strong>BIENVENIDA10</strong> llegará a {email()}.
              </p>
            }
          >
            <form class="footer__form" onSubmit={onSubscribe}>
              <label for="newsletter-email" class="visually-hidden">
                Correo electrónico
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                placeholder="tu@correo.com"
                class="footer__input"
                value={email()}
                onInput={(e) => setEmail(e.currentTarget.value)}
              />
              <button type="submit" class="btn btn--accent">
                Suscribirme
              </button>
            </form>
          </Show>
        </div>
      </section>

      <div class="container footer__main">
        <div class="footer__brand">
          <span class="logo">{brand().nombre}</span>
          <p>{brand().descripcion}</p>
          <div class="footer__social">
            <a href="#" class="icon-btn" aria-label="Instagram"><Icon name="instagram" /></a>
            <a href="#" class="icon-btn" aria-label="TikTok"><Icon name="tiktok" /></a>
            <a href="#" class="icon-btn" aria-label="Facebook"><Icon name="facebook" /></a>
          </div>
        </div>

        <div class="footer__col">
          <p class="footer__title">Tienda</p>
          <ul>
            <For each={categories.slice(0, 6)}>
              {(category) => (
                <li><A href={`/tienda/${category.id}`}>{category.nombre}</A></li>
              )}
            </For>
            <li><A href="/tienda?oferta=1">Ofertas</A></li>
          </ul>
        </div>

        <div class="footer__col">
          <p class="footer__title">Ayuda</p>
          <ul>
            <li><A href="/ayuda">Cómo comprar</A></li>
            <li><A href="/ayuda#envios">Envíos y entregas</A></li>
            <li><A href="/ayuda#preguntas">Cambios y devoluciones</A></li>
            <li><A href="/ayuda#tallas">Guía de tallas</A></li>
            <li><A href="/ayuda#contacto">Libro de reclamaciones</A></li>
          </ul>
        </div>

        <div class="footer__col">
          <p class="footer__title">Marca</p>
          <ul>
            <li><A href="/nosotros">Nosotros</A></li>
            <li><A href="/blog">Blog y novedades</A></li>
            <li><A href="/favoritos">Mis favoritos</A></li>
            <li><A href="/categorias">Categorías</A></li>
          </ul>
        </div>

        <div class="footer__col">
          <p class="footer__title">Contacto</p>
          <ul class="footer__contact">
            <li>
              <Icon name="whatsapp" />
              <a href={createGeneralWhatsAppLink()} target="_blank" rel="noopener noreferrer">
                +51 999 999 999
              </a>
            </li>
            <li>
              <Icon name="mail" />
              <span>hola@{emailDomain()}</span>
            </li>
            <li>
              <Icon name="pin" />
              <span>Av. Grau 320, Barranco, Lima</span>
            </li>
            <li>
              <Icon name="clock" />
              <span>Lun a sáb · 10:00 a 20:00</span>
            </li>
          </ul>
        </div>
      </div>

      <div class="container footer__bottom">
        <p>© 2026 {brand().nombre}. Todos los derechos reservados.</p>
        <ul class="footer__payments" aria-label="Métodos de pago">
          <li>Yape</li>
          <li>Plin</li>
          <li>Visa</li>
          <li>Mastercard</li>
        </ul>
      </div>
    </footer>
  );
}

export default Footer;
