import { A } from "@solidjs/router";
import { createSignal, For, onCleanup, onMount, Show } from "solid-js";

import { brand } from "../../config/brand";
import { categories, genres } from "../../data/categories";
import { countByCategory } from "../../data/products";
import { announcements, heroSlides } from "../../data/content";
import { favoriteIds } from "../../store/favorites";
import { menuOpen, setMenuOpen, setSearchOpen } from "../../store/ui";
import { img } from "../../utils/format";
import { createGeneralWhatsAppLink } from "../../utils/whatsapp";
import Icon from "../Icon/Icon";

import "./Header.css";

const exploreLinks = [
  { label: "Novedades", href: "/tienda?orden=nuevos" },
  { label: "Más vendidos", href: "/tienda?orden=populares" },
  { label: "Ofertas", href: "/tienda?oferta=1" },
  { label: "Todas las categorías", href: "/categorias" },
  { label: "Guía de tallas", href: "/ayuda#tallas" },
];

function Header() {
  const [announceIndex, setAnnounceIndex] = createSignal(0);
  const [scrolled, setScrolled] = createSignal(false);
  const [megaOpen, setMegaOpen] = createSignal(false);

  onMount(() => {
    const timer = setInterval(
      () => setAnnounceIndex((i) => (i + 1) % announcements.length),
      4500
    );
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    onCleanup(() => {
      clearInterval(timer);
      window.removeEventListener("scroll", onScroll);
    });
  });

  const closeMenus = () => {
    setMegaOpen(false);
    setMenuOpen(false);
  };

  const favoritesCount = () => favoriteIds().length;

  return (
    <>
      <div class="announce" role="region" aria-label="Anuncios">
        <For each={announcements}>
          {(text, i) => (
            <p
              class="announce__item"
              classList={{ "announce__item--active": announceIndex() === i() }}
              aria-hidden={announceIndex() !== i()}
            >
              {text}
            </p>
          )}
        </For>
      </div>

      <header class="header" classList={{ "header--scrolled": scrolled() || megaOpen() }}>
        <div class="container header__bar">
          <div class="header__left">
            <button
              class="icon-btn header__burger"
              onClick={() => setMenuOpen(true)}
              aria-label="Abrir menú"
              aria-expanded={menuOpen()}
            >
              <Icon name="menu" />
            </button>

            <nav class="nav" aria-label="Principal">
              <div
                class="nav__item"
                onMouseEnter={() => setMegaOpen(true)}
                onMouseLeave={() => setMegaOpen(false)}
                onFocusIn={() => setMegaOpen(true)}
                onFocusOut={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget)) setMegaOpen(false);
                }}
              >
                <A href="/tienda" class="nav__link" aria-haspopup="true" aria-expanded={megaOpen()} onClick={closeMenus}>
                  Tienda
                  <Icon name="chevronDown" class="nav__chevron" />
                </A>

                <div class="mega" classList={{ "mega--open": megaOpen() }}>
                  <div class="container mega__grid">
                    <div>
                      <p class="eyebrow mega__heading">Categorías</p>
                      <ul class="mega__cats">
                        <For each={categories}>
                          {(category) => (
                            <li>
                              <A href={`/tienda/${category.id}`} class="mega__link" onClick={closeMenus}>
                                {category.nombre}
                                <small>{countByCategory(category.id)}</small>
                              </A>
                            </li>
                          )}
                        </For>
                      </ul>
                    </div>

                    <div>
                      <p class="eyebrow mega__heading">Explorar</p>
                      <ul class="mega__list">
                        <For each={exploreLinks}>
                          {(link) => (
                            <li>
                              <A href={link.href} class="mega__link" onClick={closeMenus}>
                                {link.label}
                              </A>
                            </li>
                          )}
                        </For>
                      </ul>
                    </div>

                    <A href={heroSlides[0].cta.href} class="mega__feature" onClick={closeMenus}>
                      <div class="media mega__feature-media">
                        <img src={img(heroSlides[0].imagenes[1], { w: 700, ratio: 0.75 })} alt="" loading="lazy" />
                      </div>
                      <span class="eyebrow">{heroSlides[0].eyebrow}</span>
                      <strong>{heroSlides[0].titulo}</strong>
                    </A>
                  </div>
                </div>
              </div>

              <For each={genres.slice(0, 2)}>
                {(genre) => (
                  <A href={`/tienda?genero=${genre.id}`} class="nav__link" onClick={closeMenus}>
                    {genre.nombre}
                  </A>
                )}
              </For>

              <A href="/blog" class="nav__link" activeClass="nav__link--active">
                Blog
              </A>
              <A href="/nosotros" class="nav__link" activeClass="nav__link--active">
                Nosotros
              </A>
              <A href="/ayuda" class="nav__link" activeClass="nav__link--active">
                Ayuda
              </A>
            </nav>
          </div>

          <A href="/" class="logo" onClick={closeMenus} aria-label={`${brand().nombre}, inicio`}>
            {brand().nombre}
          </A>

          <div class="header__right">
            <button class="icon-btn" onClick={() => setSearchOpen(true)} aria-label="Buscar">
              <Icon name="search" />
            </button>

            <A href="/favoritos" class="icon-btn" aria-label={`Favoritos (${favoritesCount()})`}>
              <Icon name="heart" />
              <Show when={favoritesCount() > 0}>
                <span class="header__count">{favoritesCount()}</span>
              </Show>
            </A>

            <a
              href={createGeneralWhatsAppLink()}
              target="_blank"
              rel="noopener noreferrer"
              class="header__cta"
            >
              <Icon name="whatsapp" />
              <span>Pedir por WhatsApp</span>
            </a>
          </div>
        </div>
      </header>

      {/* Menú móvil */}
      <div class="backdrop" classList={{ "backdrop--open": menuOpen() }} onClick={() => setMenuOpen(false)} />

      <aside
        class="drawer"
        classList={{ "drawer--open": menuOpen() }}
        aria-label="Menú"
        inert={menuOpen() ? undefined : true}
      >
        <div class="drawer__top">
          <span class="logo logo--small">{brand().nombre}</span>
          <button class="icon-btn" onClick={() => setMenuOpen(false)} aria-label="Cerrar menú">
            <Icon name="close" />
          </button>
        </div>

        <button
          class="drawer__search"
          onClick={() => {
            setMenuOpen(false);
            setSearchOpen(true);
          }}
        >
          <Icon name="search" />
          Buscar prendas
        </button>

        <nav class="drawer__nav" aria-label="Menú móvil">
          <A href="/tienda" class="drawer__main-link" onClick={closeMenus}>
            Ver toda la tienda
            <Icon name="arrowRight" />
          </A>

          <p class="eyebrow drawer__heading">Categorías</p>
          <ul class="drawer__list">
            <For each={categories}>
              {(category) => (
                <li>
                  <A href={`/tienda/${category.id}`} class="drawer__link" onClick={closeMenus}>
                    {category.nombre}
                    <small>{countByCategory(category.id)}</small>
                  </A>
                </li>
              )}
            </For>
          </ul>

          <p class="eyebrow drawer__heading">Explorar</p>
          <ul class="drawer__list">
            <For each={genres.slice(0, 2)}>
              {(genre) => (
                <li>
                  <A href={`/tienda?genero=${genre.id}`} class="drawer__link" onClick={closeMenus}>
                    {genre.nombre}
                  </A>
                </li>
              )}
            </For>
            <li><A href="/tienda?oferta=1" class="drawer__link" onClick={closeMenus}>Ofertas</A></li>
            <li><A href="/blog" class="drawer__link" onClick={closeMenus}>Blog y novedades</A></li>
            <li><A href="/nosotros" class="drawer__link" onClick={closeMenus}>Nosotros</A></li>
            <li><A href="/ayuda" class="drawer__link" onClick={closeMenus}>Ayuda y envíos</A></li>
            <li>
              <A href="/favoritos" class="drawer__link" onClick={closeMenus}>
                Favoritos
                <small>{favoritesCount()}</small>
              </A>
            </li>
          </ul>
        </nav>

        <a
          href={createGeneralWhatsAppLink()}
          target="_blank"
          rel="noopener noreferrer"
          class="btn btn--whatsapp btn--block drawer__cta"
        >
          <Icon name="whatsapp" />
          Escríbenos
        </a>
      </aside>
    </>
  );
}

export default Header;
