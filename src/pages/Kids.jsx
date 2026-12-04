import { storiesFor } from '../data/kids.js'
import UiIcon from '../components/UiIcon.jsx'
import { LocaleLink, useLocale } from '../locale.jsx'

export default function Kids() {
  const { locale, t } = useLocale()
  return (
    <div className="container page-hero">
      <p className="eyebrow">{t('兒童版', 'For children')}</p>
      <h1>{t('我們可以一起練習，不害怕', 'We can practise together')}</h1>
      <p className="lede">{t('這裡用故事說明地震和火災時可以做的事。看完記得和家人一起走一次路線。如果你是大人，可以隨時回到主站。', 'Stories about what to do in an earthquake and a fire. Afterwards, walk the route with an adult. Adults can return to the main site.')}</p>
      <div className="card-grid two">
        {storiesFor(locale).map((story) => (
          <LocaleLink className="kids-card" key={story.id} to={`/kids/${story.id}`}>
            <KidsArt kind={story.id} />
            <h2>{story.title}</h2>
            <p>{story.teaser}</p>
          </LocaleLink>
        ))}
      </div>
      <p style={{ marginTop: '1.6rem' }}>
        <LocaleLink className="btn btn-ghost" to="/"><UiIcon name="home" />{t('回到主站', 'Main site')}</LocaleLink>
      </p>
    </div>
  )
}

export function KidsArt({ kind }) {
  const { t } = useLocale()
  if (kind === 'fire') {
    return (
      <svg viewBox="0 0 320 140" role="img" aria-label={t('小朋友低姿走向門口的插畫', 'A child walking low toward a door')}>
        <rect width="320" height="140" rx="24" fill="#FFE4C4" />
        <circle cx="260" cy="30" r="16" fill="#F8D48B" />
        <rect x="40" y="80" width="180" height="12" rx="6" fill="#E8C48A" />
        <circle cx="90" cy="62" r="14" fill="#F3C2A0" />
        <rect x="78" y="76" width="24" height="28" rx="10" fill="#5B8F8A" />
        <rect x="220" y="50" width="28" height="50" rx="6" fill="#C45E12" />
        <path d="M234 50c0-14 16-22 16-22s4 18-8 26" fill="#E8893A" />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 320 140" role="img" aria-label={t('小朋友躲在桌子下的插畫', 'A child under a table')}>
      <rect width="320" height="140" rx="24" fill="#D8F0F2" />
      <rect x="70" y="54" width="160" height="14" rx="4" fill="#8B5A2B" />
      <rect x="78" y="68" width="12" height="44" fill="#8B5A2B" />
      <rect x="210" y="68" width="12" height="44" fill="#8B5A2B" />
      <circle cx="148" cy="88" r="12" fill="#F3C2A0" />
      <rect x="136" y="98" width="24" height="16" rx="8" fill="#0E5C66" />
    </svg>
  )
}
