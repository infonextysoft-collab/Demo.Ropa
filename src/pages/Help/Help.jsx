import { useLocation } from "@solidjs/router";
import { createEffect, For, on } from "solid-js";

import Accordion from "../../components/Accordion/Accordion";
import Breadcrumbs from "../../components/Breadcrumbs/Breadcrumbs";
import Icon from "../../components/Icon/Icon";
import SizeTable from "../../components/SizeGuide/SizeTable";
import "../../components/SizeGuide/SizeGuide.css";

import { brand } from "../../config/brand";
import { faqs, sizeGuide } from "../../data/content";
import { usePageTitle } from "../../utils/title";
import { createGeneralWhatsAppLink, createHelpWhatsAppLink } from "../../utils/whatsapp";

import "./Help.css";

const sections = [
  { id: "como-comprar", label: "Cómo comprar" },
  { id: "envios", label: "Envíos" },
  { id: "preguntas", label: "Preguntas frecuentes" },
  { id: "tallas", label: "Guía de tallas" },
  { id: "contacto", label: "Contacto" },
];

const steps = [
  { titulo: "Elige tu prenda", texto: "Explora la tienda, filtra por talla y color y guarda tus favoritos." },
  { titulo: "Selecciona talla y color", texto: "Si dudas, abre la guía de tallas o pregúntanos con tus medidas." },
  { titulo: "Pide por WhatsApp", texto: "El mensaje se arma solo con prenda, talla, color y código." },
  { titulo: "Paga y recibe", texto: "Confirmamos stock, pagas con Yape, Plin o tarjeta y despachamos." },
];

const shipping = {
  columnas: ["Destino", "Tiempo", "Costo"],
  filas: [
    ["Lima Metropolitana", "24–48 h hábiles", "Gratis desde S/ 199 · S/ 12"],
    ["Callao", "24–48 h hábiles", "Gratis desde S/ 199 · S/ 15"],
    ["Provincias (Shalom / Olva)", "2–5 días hábiles", "Desde S/ 15"],
    ["Recojo en showroom", "Mismo día", "Gratis"],
  ],
};

const sizeTables = [
  { id: "ropa", titulo: "Polos, camisas, casacas y vestidos" },
  { id: "pantalones", titulo: "Jeans y pantalones" },
  { id: "zapatillas", titulo: "Zapatillas" },
];

function Help() {
  usePageTitle("Ayuda");
  const location = useLocation();

  // Soporta enlaces como /ayuda#tallas desde cualquier página.
  createEffect(
    on(
      () => location.hash,
      (hash) => {
        if (!hash) return;
        setTimeout(() => {
          document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 80);
      }
    )
  );

  const emailDomain = () => `${brand().nombre.toLowerCase().replace(/[^a-z]/g, "")}.pe`;

  return (
    <div class="help page-enter">
      <header class="container help-head">
        <Breadcrumbs items={[{ label: "Ayuda" }]} />
        <h1 class="h1">¿Cómo podemos ayudarte?</h1>
        <p class="lead">
          Todo sobre pedidos, envíos, cambios y tallas. Si no encuentras tu respuesta, te atendemos
          por WhatsApp en minutos.
        </p>
        <nav class="help-nav" aria-label="Secciones de ayuda">
          <For each={sections}>
            {(section) => (
              <a href={`#${section.id}`} class="chip">
                {section.label}
              </a>
            )}
          </For>
        </nav>
      </header>

      <section id="como-comprar" class="help-section">
        <div class="container help-section__grid">
          <div class="help-section__intro">
            <h2 class="h2">Cómo comprar</h2>
            <p class="muted">Sin registros ni carritos: eliges, nos escribes y listo.</p>
          </div>
          <ol class="help-steps">
            <For each={steps}>
              {(step, i) => (
                <li class="help-step">
                  <span class="help-step__num">{i() + 1}</span>
                  <h3 class="h3">{step.titulo}</h3>
                  <p class="muted">{step.texto}</p>
                </li>
              )}
            </For>
          </ol>
        </div>
      </section>

      <section id="envios" class="help-section">
        <div class="container help-section__grid">
          <div class="help-section__intro">
            <h2 class="h2">Envíos y entregas</h2>
            <p class="muted">Despachamos de lunes a sábado. Recibirás el código de seguimiento por WhatsApp.</p>
          </div>
          <SizeTable table={shipping} />
        </div>
      </section>

      <section id="preguntas" class="help-section">
        <div class="container help-section__grid">
          <div class="help-section__intro">
            <h2 class="h2">Preguntas frecuentes</h2>
            <p class="muted">Pagos, cambios, devoluciones y tallas.</p>
          </div>
          <div class="help-faqs">
            <For each={faqs}>
              {(group) => (
                <div class="help-faq-group">
                  <p class="eyebrow">{group.grupo}</p>
                  <Accordion items={group.items.map((item) => ({ title: item.pregunta, content: item.respuesta }))} />
                </div>
              )}
            </For>
          </div>
        </div>
      </section>

      <section id="tallas" class="help-section">
        <div class="container help-section__grid">
          <div class="help-section__intro">
            <h2 class="h2">Guía de tallas</h2>
            <p class="muted">
              Medidas del cuerpo en centímetros. Nuestros cortes oversize y boxy ya vienen holgados:
              elige tu talla habitual.
            </p>
          </div>
          <div class="help-tables">
            <For each={sizeTables}>
              {(table) => (
                <div>
                  <h3 class="h3">{table.titulo}</h3>
                  <SizeTable table={sizeGuide[table.id]} />
                </div>
              )}
            </For>
          </div>
        </div>
      </section>

      <section id="contacto" class="help-section">
        <div class="container">
          <div class="help-section__intro help-section__intro--wide">
            <h2 class="h2">Contacto</h2>
          </div>

          <div class="help-contact">
            <div class="help-contact__item">
              <Icon name="whatsapp" />
              <strong>WhatsApp</strong>
              <span class="muted">+51 999 999 999 · respuesta en minutos</span>
              <a href={createGeneralWhatsAppLink()} target="_blank" rel="noopener noreferrer" class="link-underline">
                Abrir chat
                <Icon name="arrowRight" />
              </a>
            </div>
            <div class="help-contact__item">
              <Icon name="mail" />
              <strong>Correo</strong>
              <span class="muted">hola@{emailDomain()} · respuesta en 24 h</span>
            </div>
            <div class="help-contact__item">
              <Icon name="pin" />
              <strong>Showroom</strong>
              <span class="muted">Av. Grau 320, Barranco · lun a sáb 10:00–20:00</span>
            </div>
          </div>

          <div class="help-claims">
            <div>
              <p class="h3">Libro de reclamaciones</p>
              <p class="muted">
                Conforme al Código de Protección y Defensa del Consumidor, puedes registrar tu queja o
                reclamo y te responderemos en un plazo máximo de 15 días hábiles.
              </p>
            </div>
            <a
              class="btn btn--outline"
              href={createHelpWhatsAppLink("registrar un reclamo en el libro de reclamaciones")}
              target="_blank"
              rel="noopener noreferrer"
            >
              Registrar reclamo
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Help;
