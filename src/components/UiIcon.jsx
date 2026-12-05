const ICONS = {
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  search: (
    <>
      <circle cx="11" cy="11" r="5.5" />
      <path d="M15.2 15.2 19 19" />
    </>
  ),
  close: <path d="M6 6l12 12M18 6 6 18" />,
  people: (
    <>
      <circle cx="7.5" cy="8" r="1.8" />
      <circle cx="16.5" cy="8" r="1.8" />
      <circle cx="12" cy="10.2" r="2" />
      <path d="M3.6 18.2v-.8A3 3 0 0 1 6.6 14.4" />
      <path d="M20.4 18.2v-.8a3 3 0 0 0-3-3" />
      <path d="M8 18.4v-.9a3.2 3.2 0 0 1 3.2-3.1h1.6a3.2 3.2 0 0 1 3.2 3.1v.9" />
    </>
  ),
  handshake: (
    <>
      <path d="M8.2 12.2 4.6 9.2a1.7 1.7 0 0 1 .1-2.5l.4-.3a1.7 1.7 0 0 1 2.3.2L10 9.2" />
      <path d="M15.8 12.2 19.4 9.2a1.7 1.7 0 0 0-.1-2.5l-.4-.3a1.7 1.7 0 0 0-2.3.2L14 9.2" />
      <path d="M8.4 13.2 11 15.8a1.8 1.8 0 0 0 2.5 0l.4-.4" />
      <path d="M10.2 11.1 12 12.9l1.8-1.8" />
      <path d="M14.4 12.6 16.2 14.4" />
    </>
  ),
  home: (
    <>
      <path d="M4 11.2 12 4.5l8 6.7" />
      <path d="M6.5 10.2V19h11V10.2" />
    </>
  ),
  'chevron-left': <path d="M14.5 6 8.5 12l6 6" />,
  'chevron-right': <path d="M9.5 6 15.5 12l-6 6" />,
  'chevron-down': <path d="M6 9.5 12 15.5 18 9.5" />,
  print: (
    <>
      <path d="M7 8V4.5h10V8" />
      <rect x="5" y="8" width="14" height="7" rx="1.4" />
      <path d="M7 13.5h10V19H7z" />
    </>
  ),
  send: <path d="M4.5 12 19.5 4.8 13.8 19.2 11.2 13.2 4.5 12z" />,
  pencil: (
    <>
      <path d="M4.5 19.5h3.8L18.2 9.6l-3.8-3.8L4.5 15.7v3.8z" />
      <path d="M12.8 7.4 16.6 11.2" />
    </>
  ),
  clipboard: (
    <>
      <rect x="6" y="4.5" width="12" height="15" rx="1.6" />
      <path d="M9 4.2h6V6H9z" />
      <path d="M9 11h6M9 14.5h4" />
    </>
  ),
  bag: (
    <>
      <path d="M7 9.2h10l.8 10.3H6.2L7 9.2z" />
      <path d="M9.5 9.2V7.4a2.5 2.5 0 0 1 5 0v1.8" />
    </>
  ),
  book: (
    <>
      <path d="M5 6.2A1.8 1.8 0 0 1 6.8 4.5H19v13.2H6.8A1.8 1.8 0 0 0 5 19.5z" />
      <path d="M5 17.7A1.8 1.8 0 0 1 6.8 16H19" />
    </>
  ),
  board: (
    <>
      <rect x="4" y="5" width="16" height="11" rx="1.4" />
      <path d="M8 19.5h8M9 9h6M9 12.2h4" />
    </>
  ),
  eye: (
    <>
      <path d="M2.5 12S6 6.8 12 6.8 21.5 12 21.5 12 18 17.2 12 17.2 2.5 12 2.5 12z" />
      <circle cx="12" cy="12" r="2.2" />
    </>
  ),
  mail: (
    <>
      <rect x="3.5" y="6" width="17" height="12" rx="1.6" />
      <path d="M4 7.2 12 12.4 20 7.2" />
    </>
  ),
  download: (
    <>
      <path d="M12 4.5v9" />
      <path d="M8.2 10.2 12 14l3.8-3.8" />
      <path d="M5 18.5h14" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s6-5.1 6-10a6 6 0 1 0-12 0c0 4.9 6 10 6 10z" />
      <circle cx="12" cy="11" r="1.8" />
    </>
  ),
  house: <path d="M4 11.2 12 4.5l8 6.7V20H4v-8.8z" />,
  language: (
    <>
      <circle cx="12" cy="12" r="8" />
      <path d="M4 12h16" />
      <path d="M12 4c2.2 2.2 3.3 4.8 3.3 8s-1.1 5.8-3.3 8c-2.2-2.2-3.3-4.8-3.3-8s1.1-5.8 3.3-8z" />
    </>
  ),
  utensils: (
    <>
      <path d="M8 3.8v6.2a1.8 1.8 0 0 0 1.8 1.8V20" />
      <path d="M6.2 3.8v3.6M9.8 3.8v3.6" />
      <path d="M16.2 3.8c0 3.4 1.8 4.4 1.8 7.2V20" />
    </>
  ),
  building: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="1.2" />
      <path d="M8 8h2M14 8h2M8 12h2M14 12h2M10 20v-3.5h4V20" />
    </>
  ),
  baby: (
    <>
      <circle cx="12" cy="12" r="7" />
      <circle cx="9.7" cy="11" r="0.7" fill="currentColor" stroke="none" />
      <circle cx="14.3" cy="11" r="0.7" fill="currentColor" stroke="none" />
      <path d="M9.8 14.4c.7.8 1.4 1.1 2.2 1.1s1.5-.3 2.2-1.1" />
    </>
  ),
  elder: (
    <>
      <circle cx="9.5" cy="7.2" r="2.1" />
      <path d="M5.2 19.2v-1.6A3.8 3.8 0 0 1 9 13.8h1a3.8 3.8 0 0 1 3.8 3.8v1.6" />
      <path d="M16.2 8.2 18.4 19" />
    </>
  ),
  paw: (
    <>
      <circle cx="7.2" cy="9" r="1.35" />
      <circle cx="10.6" cy="6.6" r="1.35" />
      <circle cx="14.4" cy="6.6" r="1.35" />
      <circle cx="17.6" cy="9.2" r="1.35" />
      <ellipse cx="12.4" cy="14.6" rx="3.3" ry="2.7" />
    </>
  ),
  access: (
    <>
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="8.6" r="1.15" fill="currentColor" stroke="none" />
      <path d="M8 12.4h8M12 12.4 10 17.2M12 12.4l2.3 4.4" />
    </>
  ),
  quake: <path d="M3.5 14.5 6.5 12l2.2 4 3.2-6.2 2.2 5.2 2.6-3.2 3.8 2.2" />,
  storm: (
    <>
      <path d="M7.2 15.2a4.2 4.2 0 0 1 .4-8.2 5.2 5.2 0 0 1 9.8 1.6 3.4 3.4 0 0 1 .2 6.6H7.2z" />
      <path d="M10 17.2 8.6 20M14.2 17.2 12.8 20" />
    </>
  ),
  flood: (
    <>
      <path d="M3.5 9.5c1.8 1.4 3.6 1.4 5.4 0s3.6-1.4 5.4 0 3.6 1.4 5.2 0" />
      <path d="M3.5 14.5c1.8 1.4 3.6 1.4 5.4 0s3.6-1.4 5.4 0 3.6 1.4 5.2 0" />
    </>
  ),
  landslide: <path d="M3 18.5 9.2 8.2l3.6 5.2 2.2-3 6 8.1H3z" />,
  fire: <path d="M12 3.8s4.2 4.2 4.2 8.2a4.2 4.2 0 1 1-8.4 0c0-2 1.6-4.6 4.2-8.2z" />,
  bolt: <path d="M13 3.5 6.2 13h4.6L9.6 20.5 17.8 11h-4.6L13 3.5z" />,
  factory: (
    <>
      <path d="M3.5 19.5V10.2l5.5 3.4V10l5.5 3.4V8h6v11.5h-17z" />
      <path d="M16.5 8V5.2" />
    </>
  ),
  check: <path d="M5 12.5 9.5 17 19 7" />,
  play: <path d="M9 6.5v11l8.5-5.5L9 6.5z" />,
  pause: <path d="M8 6.5v11M16 6.5v11" />,
  drop: <path d="M12 3.6s5 5.2 5 9a5 5 0 0 1-10 0c0-3.8 5-9 5-9z" />,
  tin: (
    <>
      <ellipse cx="12" cy="6.2" rx="6" ry="2.1" />
      <path d="M6 6.2v9.6c0 1.2 2.7 2.2 6 2.2s6-1 6-2.2V6.2" />
      <path d="M6 10.2c0 1.2 2.7 2.1 6 2.1s6-.9 6-2.1" />
    </>
  ),
  torch: (
    <>
      <path d="M9.2 9.2h5.6v8.2a1.2 1.2 0 0 1-1.2 1.2h-3.2a1.2 1.2 0 0 1-1.2-1.2z" />
      <path d="M10.2 9.2V6.4h3.6v2.8M10.4 15.2h3.2" />
      <path d="M8 5.2 9.6 6.8M16 5.2 14.4 6.8M12 3.6v2" />
    </>
  ),
  radio: (
    <>
      <rect x="4" y="8" width="16" height="10" rx="1.8" />
      <circle cx="9" cy="13" r="1.8" />
      <path d="M13.5 11.4h3.2M13.5 14.4h3.2M8 8 14.5 4" />
    </>
  ),
  battery: (
    <>
      <rect x="3.5" y="7.5" width="14.5" height="9" rx="1.4" />
      <path d="M18 10.2h2v3.6h-2M7.2 12h3.2M8.8 10.4v3.2" />
    </>
  ),
  whistle: (
    <>
      <path d="M3.8 11.2h8.2a3.6 3.6 0 1 1 0 2.8H7.2" />
      <circle cx="15.2" cy="12.4" r="1" />
      <path d="M6.2 11.2V8" />
    </>
  ),
  cross: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="3" />
      <path d="M12 8v8M8 12h8" />
    </>
  ),
  pill: (
    <>
      <path d="M8.2 8.2h5.2a3.6 3.6 0 0 1 0 7.2H8.2a3.6 3.6 0 0 1 0-7.2z" />
      <path d="M12 8.2v7.2" />
    </>
  ),
  mask: (
    <>
      <path d="M4.2 11.2c0 4.6 3 7.2 7.8 7.2s7.8-2.6 7.8-7.2" />
      <path d="M4.2 11.2C6.4 9.2 8.8 8.2 12 8.2s5.6 1 7.8 3" />
      <path d="M9 13.4h6" />
    </>
  ),
  doc: (
    <>
      <path d="M7 4h7l4 4v12H7z" />
      <path d="M14 4v4h4M10 12.2h5M10 15.4h3.5" />
    </>
  ),
  coins: (
    <>
      <ellipse cx="12" cy="7.4" rx="6" ry="2.2" />
      <path d="M6 7.4v3c0 1.2 2.7 2.2 6 2.2s6-1 6-2.2v-3" />
      <path d="M6 10.4v3.2c0 1.2 2.7 2.2 6 2.2s6-1 6-2.2v-3.2" />
    </>
  ),
  knife: (
    <>
      <path d="M5 19.2 14.6 5.2" />
      <path d="M13.6 4.8c2.2 1.2 4.4 3.6 4.4 6.2" />
      <path d="M5 19.2h3.2" />
    </>
  ),
  blanket: (
    <>
      <path d="M5 8h14v9.2H5z" />
      <path d="M5 12h14M9 8v4M15 8v4" />
    </>
  ),
  coat: (
    <>
      <path d="M8.2 6.4 12 4.2l3.8 2.2" />
      <path d="M6.8 8.2 5 19.2h14l-1.8-11" />
      <path d="M9.2 8.2h5.6" />
    </>
  ),
  map: (
    <>
      <path d="M4 6.6 9 4.6l6 2 5-2v12.6l-5 2-6-2-4 2z" />
      <path d="M9 4.6v12.6M15 6.6v12.6" />
    </>
  ),
  sun: (
    <>
      <circle cx="12" cy="12" r="3.1" />
      <path d="M12 4.4v2.1M12 17.5v2.1M4.4 12h2.1M17.5 12h2.1M6.6 6.6l1.5 1.5M15.9 15.9l1.5 1.5M17.4 6.6l-1.5 1.5M8.1 15.9 6.6 17.4" />
    </>
  ),
  shirt: <path d="M8.2 6.4 12 8.4l3.8-2 2.8 2.1-1.8 2.2V19H7.2V10.7L5.4 8.5z" />,
  bottle: (
    <>
      <path d="M10 3.8h4v2.4l1.4 1.8V19a1 1 0 0 1-1 1h-4.8a1 1 0 0 1-1-1V8l1.4-1.8z" />
      <path d="M10 6.2h4" />
    </>
  ),
  card: (
    <>
      <rect x="3.5" y="6" width="17" height="12" rx="1.6" />
      <path d="M3.5 10h17M7 13.5h4" />
    </>
  ),
  glasses: (
    <>
      <circle cx="8" cy="12.5" r="2.8" />
      <circle cx="16" cy="12.5" r="2.8" />
      <path d="M10.8 12.5h2.4M5.2 12.2 4 10.6M18.8 12.2 20 10.6" />
    </>
  ),
  calendar: (
    <>
      <rect x="4" y="5.5" width="16" height="14" rx="1.6" />
      <path d="M4 10h16M8 3.8v3.2M16 3.8v3.2" />
    </>
  ),
  phone: (
    <>
      <rect x="7" y="3.5" width="10" height="17" rx="2" />
      <path d="M11 17.6h2" />
    </>
  ),
}

export default function UiIcon({ name, className = '' }) {
  return (
    <svg
      className={`ui-icon${className ? ` ${className}` : ''}`}
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {ICONS[name]}
    </svg>
  )
}

export function IconField({ icon, children }) {
  return (
    <div className="icon-field">
      <UiIcon name={icon} />
      {children}
    </div>
  )
}
