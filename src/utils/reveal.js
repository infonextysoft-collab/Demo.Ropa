// Directiva Solid `use:reveal` — muestra el elemento con un fade suave al entrar en pantalla.
// Uso: <section use:reveal> ... </section>

export function reveal(el) {
  el.classList.add("reveal");

  if (typeof IntersectionObserver === "undefined") {
    el.classList.add("reveal--visible");
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          el.classList.add("reveal--visible");
          observer.unobserve(el);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
  );

  observer.observe(el);
}
