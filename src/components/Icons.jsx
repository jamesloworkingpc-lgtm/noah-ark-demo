import { useId } from 'react'

export function FlagHk({ className }) {
  return (
    <svg className={className} viewBox="0 0 60 40" aria-hidden="true">
      <rect width="60" height="40" fill="#DE2910" />
      <g fill="#fff" transform="translate(30 20)">
        {[0, 72, 144, 216, 288].map((deg) => (
          <ellipse key={deg} cx="0" cy="-6.4" rx="3.5" ry="5.2" transform={`rotate(${deg})`} />
        ))}
        <circle r="2.3" fill="#DE2910" />
      </g>
    </svg>
  )
}

function starPoints(cx, cy, r) {
  const points = []
  for (let i = 0; i < 5; i += 1) {
    const outer = -Math.PI / 2 + (i * 2 * Math.PI) / 5
    const inner = outer + Math.PI / 5
    points.push(`${cx + r * Math.cos(outer)},${cy + r * Math.sin(outer)}`)
    points.push(`${cx + r * 0.4 * Math.cos(inner)},${cy + r * 0.4 * Math.sin(inner)}`)
  }
  return points.join(' ')
}

export function LangFlag({ code, className }) {
  const clip = `lang-flag-${code}-${useId().replace(/:/g, '')}`
  return (
    <svg className={className} viewBox="0 0 60 40" aria-hidden="true">
      {code === 'cn' && (
        <>
          <rect width="60" height="40" fill="#DE2910" />
          <polygon points={starPoints(12, 9, 4.2)} fill="#FFDE00" />
          <polygon points={starPoints(20, 4.2, 1.5)} fill="#FFDE00" />
          <polygon points={starPoints(23, 8, 1.5)} fill="#FFDE00" />
          <polygon points={starPoints(23, 12.4, 1.5)} fill="#FFDE00" />
          <polygon points={starPoints(20, 16, 1.5)} fill="#FFDE00" />
        </>
      )}
      {code === 'us' && (
        <>
          {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((row) => (
            <rect key={row} y={row * (40 / 13)} width="60" height={40 / 13 + 0.2} fill={row % 2 ? '#fff' : '#BF0A30'} />
          ))}
          <rect width="26" height={40 * 7 / 13} fill="#002868" />
          {[0, 1, 2, 3, 4].map((row) =>
            [0, 1, 2, 3, 4, 5].slice(0, row % 2 ? 5 : 6).map((col) => (
              <circle
                key={`${row}-${col}`}
                cx={2.4 + col * 4 + (row % 2 ? 2 : 0)}
                cy={2.2 + row * 3.5}
                r="0.7"
                fill="#fff"
              />
            )),
          )}
        </>
      )}
      {code === 'in' && (
        <>
          <rect width="60" height="13.4" fill="#FF9933" />
          <rect y="13.3" width="60" height="13.4" fill="#fff" />
          <rect y="26.6" width="60" height="13.4" fill="#138808" />
          <circle cx="30" cy="20" r="5" fill="none" stroke="#000080" strokeWidth="0.7" />
          {[0, 45, 90, 135].map((deg) => (
            <path key={deg} d="M30 15.2v9.6" stroke="#000080" strokeWidth="0.45" transform={`rotate(${deg} 30 20)`} />
          ))}
        </>
      )}
      {code === 'es' && (
        <>
          <rect width="60" height="40" fill="#AA151B" />
          <rect y="10" width="60" height="20" fill="#F1BF00" />
        </>
      )}
      {code === 'fr' && (
        <>
          <rect width="20" height="40" fill="#0055A4" />
          <rect x="20" width="20" height="40" fill="#fff" />
          <rect x="40" width="20" height="40" fill="#EF4135" />
        </>
      )}
      {code === 'sa' && (
        <>
          <rect width="60" height="40" fill="#006C35" />
          <path d="M10 27c12-6 28-6 40 0" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M48 25.2l4 1.8-4 1.2z" fill="#fff" />
        </>
      )}
      {code === 'bd' && (
        <>
          <rect width="60" height="40" fill="#006A4E" />
          <circle cx="26" cy="20" r="9" fill="#F42A41" />
        </>
      )}
      {code === 'br' && (
        <>
          <rect width="60" height="40" fill="#009B3A" />
          <polygon points="30,4 56,20 30,36 4,20" fill="#FFDF00" />
          <circle cx="30" cy="20" r="8" fill="#002776" />
        </>
      )}
      {code === 'ru' && (
        <>
          <rect width="60" height="13.4" fill="#fff" />
          <rect y="13.3" width="60" height="13.4" fill="#0039A6" />
          <rect y="26.6" width="60" height="13.4" fill="#D52B1E" />
        </>
      )}
      {code === 'de' && (
        <>
          <rect width="60" height="13.4" fill="#000" />
          <rect y="13.3" width="60" height="13.4" fill="#DD0000" />
          <rect y="26.6" width="60" height="13.4" fill="#FFCE00" />
        </>
      )}
      {code === 'jp' && (
        <>
          <rect width="60" height="40" fill="#fff" />
          <circle cx="30" cy="20" r="10" fill="#BC002D" />
        </>
      )}
      {code === 'kr' && (
        <>
          <rect width="60" height="40" fill="#fff" />
          <defs>
            <clipPath id={clip}>
              <circle cx="30" cy="20" r="8" />
            </clipPath>
          </defs>
          <g clipPath={`url(#${clip})`}>
            <rect x="22" y="12" width="16" height="8" fill="#CD2E3A" />
            <rect x="22" y="20" width="16" height="8" fill="#0047A0" />
            <circle cx="34" cy="20" r="4" fill="#CD2E3A" />
            <circle cx="26" cy="20" r="4" fill="#0047A0" />
          </g>
        </>
      )}
    </svg>
  )
}

export function FlagUk({ className }) {
  const clip = `uk-flag-${useId().replace(/:/g, '')}`
  return (
    <svg className={className} viewBox="0 0 60 40" aria-hidden="true">
      <defs>
        <clipPath id={clip}>
          <rect width="60" height="40" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clip})`}>
        <rect width="60" height="40" fill="#012169" />
        <path d="M0 0l60 40M60 0L0 40" stroke="#fff" strokeWidth="8" />
        <path d="M0 0l60 40M60 0L0 40" stroke="#C8102E" strokeWidth="4" />
        <path d="M30 0v40M0 20h60" stroke="#fff" strokeWidth="14" />
        <path d="M30 0v40M0 20h60" stroke="#C8102E" strokeWidth="8" />
      </g>
    </svg>
  )
}

export function ArkLogo({ className }) {
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="#0C3D45" />
      <path d="M8 44c6-6 12-2 16-6s8-8 16-6 10 6 16 4" fill="none" stroke="#E4F3F4" strokeWidth="3" strokeLinecap="round" />
      <path d="M18 38l7-16h14l7 16" fill="none" stroke="#F6F0E6" strokeWidth="3" strokeLinejoin="round" />
      <path d="M25 22v-6h6v6" fill="none" stroke="#F6F0E6" strokeWidth="3" strokeLinejoin="round" />
      <path d="M6 50h52" stroke="#2B9AA6" strokeWidth="3" strokeLinecap="round" />
    </svg>
  )
}

export function WaveHero({ className }) {
  return (
    <svg className={className} viewBox="0 0 560 420" role="img" aria-label="平靜海面與方舟的插畫">
      <rect width="560" height="420" rx="32" fill="#0C3D45" />
      <circle cx="430" cy="90" r="36" fill="#F6E7C8" opacity="0.9" />
      <path d="M40 300c70-50 130-20 180-70s90-90 170-70 110 70 170 45" fill="none" stroke="#2B9AA6" strokeWidth="16" strokeLinecap="round" />
      <path d="M30 340c80-40 150-10 210-50s100-80 190-60 90 50 140 40" fill="none" stroke="#E4F3F4" strokeWidth="10" strokeLinecap="round" opacity="0.7" />
      <path d="M160 250l50-110h120l50 110" fill="#F6F0E6" />
      <path d="M210 140v-44h50v44" fill="#F6F0E6" />
      <rect x="230" y="168" width="22" height="22" rx="3" fill="#0C3D45" />
      <rect x="288" y="168" width="22" height="22" rx="3" fill="#0C3D45" />
      <path d="M20 372h520" stroke="#187985" strokeWidth="10" strokeLinecap="round" />
    </svg>
  )
}

export function IconList() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true">
      <rect x="3" y="4" width="22" height="20" rx="4" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M8 10h12M8 14h12M8 18h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

export function IconPrint() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true">
      <path d="M8 8V5h12v3M8 17v6h12v-6" fill="none" stroke="currentColor" strokeWidth="2" />
      <rect x="4" y="8" width="20" height="10" rx="2" fill="none" stroke="currentColor" strokeWidth="2" />
    </svg>
  )
}

export function IconEar() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true">
      <path d="M10 19c0 2 1.6 3.5 3.6 3.5 3 0 5.4-2.6 5.4-6.5 0-5-3-8-7-8s-7 3.4-7 8" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M13 13.5c0-1.4.8-2.2 2-2.2 1.3 0 2.2 1 2.2 2.6 0 2.2-1.6 3.2-2.2 4.6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

export function IconQuake() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true">
      <path d="M6 22V10l8-5 8 5v12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M11 22v-7h6v7" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M3 16.5l3-1 2 2 3-3 2 2 3-2 3 2 3-1" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  )
}

export function IconStorm() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true">
      <path d="M8 16a6 6 0 0 1 1-11 7 7 0 0 1 13 3 5 5 0 0 1 1 10H8Z" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M11 19l-2 4M15 19l-2 5M19 19l-1.5 3.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

export function IconFire() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true">
      <path d="M14 4s4 5 4 9a4 4 0 1 1-8 0c0-2 2-5 4-9Z" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M10 22c1.2 1.3 2.6 2 4 2s2.8-.7 4-2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

export function IconIndustry() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true">
      <path d="M4 22V12l7 4V12l7 4V8h6v14H4Z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M20 8v-3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

export function IconBag() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true">
      <path d="M8 11h12l1 11H7L8 11Z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <path d="M11 11V8a3 3 0 0 1 6 0v3" fill="none" stroke="currentColor" strokeWidth="2" />
    </svg>
  )
}

export function IconFamily() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true">
      <circle cx="9" cy="8" r="2.4" fill="none" stroke="currentColor" strokeWidth="2" />
      <circle cx="18" cy="8.5" r="2.1" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M4.5 21v-2.2A4.5 4.5 0 0 1 9 14.3 4.5 4.5 0 0 1 13.5 18.8V21M14.5 21v-2a4 4 0 0 1 3.5-3.9 4 4 0 0 1 3.5 3.9V21" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

export function IconSpeaker() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
      <path d="M3 7.5h3L10 4v10L6 10.5H3V7.5Z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M12.3 7a3 3 0 0 1 0 4M14.2 5.2a5.2 5.2 0 0 1 0 7.6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

export function IconShield() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true">
      <path d="M14 4 6 7.5v7.2c0 5 3.6 8.2 8 9.3 4.4-1.1 8-4.3 8-9.3V7.5L14 4Z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  )
}
