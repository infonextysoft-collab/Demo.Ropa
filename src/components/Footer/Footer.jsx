import { A } from "@solidjs/router";
import "./Footer.css";

function Footer() {
  return (
    <footer class="footer">
      <div class="footer__container">
        <div class="footer__brand-box">
          <div class="footer__logo">U</div>

          <div>
            <h3>Urban Wear</h3>
            <p>
              Ropa, calzado y accesorios disponibles para consulta directa por
              WhatsApp.
            </p>
          </div>
        </div>

        <div class="footer__links">
          <A href="/">Inicio</A>
          <A href="/productos">Productos</A>
          <A href="/como-pedir">Cómo pedir</A>
        </div>

        <div class="footer__info">
          <p>Atención por WhatsApp</p>
          <strong>+51 999 999 999</strong>
          <span>Lunes a sábado · 9:00 a.m. - 8:00 p.m.</span>
        </div>
      </div>

      <div class="footer__bottom">
        <p>© 2026 Urban Wear. Todos los derechos reservados.</p>
      </div>
    </footer>
  );
}

export default Footer;