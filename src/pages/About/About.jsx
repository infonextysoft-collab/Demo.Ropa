import { A } from "@solidjs/router";
import { For } from "solid-js";

import Breadcrumbs from "../../components/Breadcrumbs/Breadcrumbs";
import Icon from "../../components/Icon/Icon";
import SectionHead from "../../components/SectionHead/SectionHead";

import { brand } from "../../config/brand";
import { img } from "../../utils/format";
import { reveal } from "../../utils/reveal";
import { usePageTitle } from "../../utils/title";
import { createGeneralWhatsAppLink } from "../../utils/whatsapp";

import "./About.css";

reveal;

const values = [
  {
    titulo: "Telas peruanas",
    texto: "Algodón pima, alpaca y denim de proveedores nacionales. Cuestan más, pero se sienten mejor y duran años.",
  },
  {
    titulo: "Lotes pequeños",
    texto: "Producimos poco y seguido. Menos desperdicio, más control de calidad y colecciones que se renuevan cada mes.",
  },
  {
    titulo: "Precios honestos",
    texto: "Vendemos directo, sin intermediarios. Lo que ahorras en márgenes lo invertimos en mejores materiales.",
  },
];

const process = [
  { etapa: "Diseño", texto: "Bocetos inspirados en la calle y en lo que nos piden por WhatsApp." },
  { etapa: "Patronaje y pruebas", texto: "Tres pruebas de calce con personas reales antes de producir." },
  { etapa: "Producción", texto: "Talleres familiares en Lima que conocemos por nombre." },
  { etapa: "Control y envío", texto: "Revisamos cada prenda a mano y la despachamos en 24 horas." },
];

function About() {
  usePageTitle("Nosotros");

  return (
    <div class="about page-enter">
      <header class="container about__hero">
        <Breadcrumbs items={[{ label: "Nosotros" }]} />
        <h1 class="display about__title">Ropa hecha para durar, diseñada en Lima.</h1>
        <div class="about__intro">
          <p class="lead">
            {brand().nombre} nació en 2019 en un pequeño taller de Barranco con una idea simple: hacer
            prendas que se usen todos los días y que sigan viéndose bien después de muchas lavadas.
          </p>
          <p class="muted">
            Hoy somos un equipo de 14 personas entre diseño, taller y atención. Seguimos vendiendo
            directo, respondiendo cada mensaje de WhatsApp y probando cada prenda antes de lanzarla.
          </p>
        </div>
      </header>

      <div class="container about__collage">
        <div class="media">
          <img src={img("1490481651871-ab68de25d43d", { w: 1200, ratio: 0.9 })} alt="Prendas en el taller" />
        </div>
        <div class="media">
          <img src={img("1445205170230-053b83016050", { w: 800, ratio: 0.7 })} alt="Showroom" loading="lazy" />
        </div>
        <div class="media">
          <img src={img("1512436991641-6745cdb1723f", { w: 800, ratio: 0.7 })} alt="Colección colgada en percheros" loading="lazy" />
        </div>
      </div>

      <section class="section" use:reveal>
        <div class="container">
          <SectionHead eyebrow="Lo que nos mueve" title="Tres decisiones que tomamos cada día" />
          <div class="about__values">
            <For each={values}>
              {(value) => (
                <div class="about__value">
                  <h3 class="h3">{value.titulo}</h3>
                  <p class="muted">{value.texto}</p>
                </div>
              )}
            </For>
          </div>
        </div>
      </section>

      <section class="section section--ink" use:reveal>
        <div class="container about__process">
          <div class="about__process-intro">
            <span class="eyebrow">Proceso</span>
            <h2 class="h2">Del boceto a tu puerta</h2>
          </div>
          <dl class="about__steps">
            <For each={process}>
              {(step) => (
                <div class="about__step">
                  <dt>{step.etapa}</dt>
                  <dd>{step.texto}</dd>
                </div>
              )}
            </For>
          </dl>
        </div>
      </section>

      <section class="section" use:reveal>
        <div class="container about__visit">
          <div class="media">
            <img src={img("1567401893414-76b7b1e5a7a5", { w: 1000, ratio: 0.75 })} alt="Interior del showroom" loading="lazy" />
          </div>
          <div class="about__visit-text">
            <span class="eyebrow">Showroom</span>
            <h2 class="h2">Visítanos en Barranco</h2>
            <p class="muted">
              Av. Grau 320, Barranco. De lunes a sábado de 10:00 a 20:00. Pruébate las prendas, recoge
              tus pedidos sin costo o pide asesoría de tallas en persona.
            </p>
            <div class="about__visit-actions">
              <A href="/tienda" class="btn btn--primary">
                Ver la tienda
              </A>
              <a href={createGeneralWhatsAppLink()} target="_blank" rel="noopener noreferrer" class="btn btn--outline">
                <Icon name="whatsapp" />
                Escríbenos
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;
