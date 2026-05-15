import { A } from "@solidjs/router";
import WhatsAppButton from "../../components/WhatsAppButton/WhatsAppButton";
import SectionTitle from "../../components/SectionTitle/SectionTitle";

import "./HowToOrder.css";

function HowToOrder() {
  return (
    <section class="how-page section-padding">
      <div class="page-container">
        <SectionTitle
          label="Cómo pedir"
          title="Realiza tu pedido de forma rápida por WhatsApp"
          description="Este catálogo no usa carrito ni pago automático. La atención es directa por WhatsApp para confirmar tallas, colores, stock, precios y entrega."
          center
        />

        <div class="how-page__steps">
          <div class="how-page__step">
            <span>01</span>
            <h3>Explora el catálogo</h3>
            <p>
              Revisa las prendas disponibles, entra al detalle y mira la
              descripción de cada producto.
            </p>
          </div>

          <div class="how-page__step">
            <span>02</span>
            <h3>Elige la prenda</h3>
            <p>
              Selecciona el polo, jean, casaca, zapatilla o accesorio que te
              interesa.
            </p>
          </div>

          <div class="how-page__step">
            <span>03</span>
            <h3>Consulta por WhatsApp</h3>
            <p>
              Presiona “Quiero esta prenda” para enviar un mensaje automático
              con el nombre del producto.
            </p>
          </div>

          <div class="how-page__step">
            <span>04</span>
            <h3>Confirma tu pedido</h3>
            <p>
              Coordina talla, color, forma de pago, delivery, recojo o envío con
              atención personalizada.
            </p>
          </div>
        </div>

        <div class="how-page__box">
          <div>
            <h2>¿Tienes una consulta general?</h2>
            <p>
              Escríbenos por WhatsApp para preguntar por nuevas prendas,
              disponibilidad, tallas o promociones.
            </p>
          </div>

          <WhatsAppButton>Hablar con un vendedor</WhatsAppButton>
        </div>

        <div class="how-page__actions">
          <A href="/productos" class="btn btn-secondary">
            Ver catálogo
          </A>

          <A href="/productos" class="btn btn-primary">
            Ver prendas
          </A>
        </div>
      </div>
    </section>
  );
}

export default HowToOrder;