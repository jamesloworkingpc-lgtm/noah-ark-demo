import voices from '../data/voices.json'
import { useLocale } from '../locale.jsx'

export function FaceRow() {
  const { locale } = useLocale()
  const copy = locale === 'en' ? 'en' : 'zh-Hant'
  return (
    <div className="face-row">
      {voices.team.map((person) => (
        <figure key={person.photo}>
          <img src={person.photo} alt={person[copy].name} />
          <figcaption>
            <strong>{person[copy].name}</strong>
            <div>{person[copy].role}</div>
          </figcaption>
        </figure>
      ))}
    </div>
  )
}

export default function Voices({ page }) {
  const { locale } = useLocale()
  const copy = locale === 'en' ? 'en' : 'zh-Hant'
  const items = voices.quotes.filter((item) => item.pages.includes(page))
  return (
    <div className="voice-grid">
      {items.map((item) => (
        <figure className="voice" key={item.id}>
          <img src={item.photo} alt="" />
          <blockquote>
            <p>{item[copy].quote}</p>
          </blockquote>
          <figcaption>{item[copy].name} · {item[copy].place}</figcaption>
        </figure>
      ))}
    </div>
  )
}
