// Set de íconos lineales propio (sin dependencias). Heredan color con currentColor.
// Cada entrada es una función: en Solid un JSX guardado es un único nodo del DOM,
// así que hay que crear uno nuevo en cada uso para poder repetir el ícono.
const paths = {
  search: () => <><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></>,
  heart: () => <path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 7.5 2.8C19.5 15.4 12 20 12 20Z" />,
  menu: () => <><path d="M3 7h18" /><path d="M3 12h18" /><path d="M3 17h18" /></>,
  close: () => <><path d="M6 6l12 12" /><path d="M18 6 6 18" /></>,
  arrowRight: () => <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
  arrowLeft: () => <><path d="M19 12H5" /><path d="m11 6-6 6 6 6" /></>,
  chevronDown: () => <path d="m6 9 6 6 6-6" />,
  chevronRight: () => <path d="m9 6 6 6-6 6" />,
  plus: () => <><path d="M12 5v14" /><path d="M5 12h14" /></>,
  minus: () => <path d="M5 12h14" />,
  eye: () => <><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" /><circle cx="12" cy="12" r="2.8" /></>,
  filter: () => <><path d="M4 6h16" /><path d="M7 12h10" /><path d="M10 18h4" /></>,
  truck: () => <><path d="M3 6h11v10H3z" /><path d="M14 10h4l3 3v3h-7" /><circle cx="7" cy="17.5" r="1.6" /><circle cx="17" cy="17.5" r="1.6" /></>,
  refresh: () => <><path d="M20 11a8 8 0 0 0-14.5-4.5L4 8" /><path d="M4 4v4h4" /><path d="M4 13a8 8 0 0 0 14.5 4.5L20 16" /><path d="M20 20v-4h-4" /></>,
  card: () => <><rect x="3" y="5.5" width="18" height="13" rx="2" /><path d="M3 10h18" /></>,
  ruler: () => <><path d="M3 15 15 3l6 6L9 21z" /><path d="m7 11 2 2" /><path d="m10 8 2 2" /><path d="m13 5 2 2" /></>,
  grid2: () => <><rect x="4" y="4" width="7" height="16" /><rect x="13" y="4" width="7" height="16" /></>,
  grid3: () => <><rect x="3" y="4" width="4.5" height="16" /><rect x="9.75" y="4" width="4.5" height="16" /><rect x="16.5" y="4" width="4.5" height="16" /></>,
  check: () => <path d="m5 12.5 4.5 4.5L19 7.5" />,
  pin: () => <><path d="M12 21s-6.5-5.7-6.5-11a6.5 6.5 0 0 1 13 0c0 5.3-6.5 11-6.5 11Z" /><circle cx="12" cy="10" r="2.3" /></>,
  clock: () => <><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></>,
  mail: () => <><rect x="3" y="5.5" width="18" height="13" rx="2" /><path d="m4 7 8 6 8-6" /></>,
  instagram: () => <><rect x="3.5" y="3.5" width="17" height="17" rx="4.5" /><circle cx="12" cy="12" r="3.8" /><circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" /></>,
  tiktok: () => <path d="M14 3.5v11a3.5 3.5 0 1 1-3.5-3.5M14 3.5c.4 2.6 2.2 4.3 5 4.5" />,
  facebook: () => <path d="M14.5 8H17V4.5h-2.5A4 4 0 0 0 10.5 8.5V11H8v3.5h2.5V21H14v-6.5h2.6l.4-3.5h-3V8.8c0-.5.2-.8.5-.8Z" />,
  whatsapp: () => (
    <path
      fill="currentColor"
      stroke="none"
      d="M12 2.2A9.8 9.8 0 0 0 3.6 17l-1.4 5 5.2-1.4A9.8 9.8 0 1 0 12 2.2Zm0 17.9a8.1 8.1 0 0 1-4.1-1.1l-.3-.2-3.1.8.8-3-.2-.3A8.1 8.1 0 1 1 12 20.1Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.6 2.6 0 0 0 1.7-1.2 2.1 2.1 0 0 0 .2-1.2c-.1-.1-.2-.2-.5-.3Z"
    />
  ),
  palette: () => <><path d="M12 3a9 9 0 1 0 0 18c1.2 0 1.8-.9 1.8-1.8 0-1.3-1-1.6-1-2.7 0-1 .8-1.5 1.8-1.5H17a4 4 0 0 0 4-4C21 6.6 17 3 12 3Z" /><circle cx="7.5" cy="11" r="1.2" fill="currentColor" /><circle cx="10.5" cy="7" r="1.2" fill="currentColor" /><circle cx="15.5" cy="7.5" r="1.2" fill="currentColor" /></>,
};

function Icon(props) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      stroke-width={props.strokeWidth || 1.6}
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
      class={props.class}
    >
      {paths[props.name]?.()}
    </svg>
  );
}

export default Icon;
