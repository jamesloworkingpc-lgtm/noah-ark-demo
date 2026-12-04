import SpeakButton from '../components/SpeakButton.jsx'
import Voices, { FaceRow } from '../components/Voices.jsx'
import courses from '../data/courses.json'
import news from '../data/news.json'
import { lessonsFor } from '../data/lessons.js'
import UiIcon from '../components/UiIcon.jsx'
import { LocaleLink, useLocale } from '../locale.jsx'

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

function formatNewsDate(iso, locale) {
  const [year, month, day] = iso.split('-').map(Number)
  if (locale === 'en') return `${day} ${MONTHS[month - 1]} ${year}`
  return `${year}年${month}月${day}日`
}

export default function Home() {
  const { locale, t } = useLocale()
  const lessons = lessonsFor(locale).lessons
  const heroText = t(
    '現代挪亞方舟是防災教育組織，為住戶、學校與職場提供工作坊、一日課程、家庭應變計劃和逃生包清單。',
    'Modern Noah’s Ark is a preparedness organisation. It offers workshops, one-day courses, a family plan, and a go-bag list for households, schools, and workplaces.',
  )
  const picks = [
    ...courses.map((course) => {
      const copy = course[locale]
      return {
        key: course.id,
        to: `/courses/${course.id}`,
        title: copy.title,
        photo: course.id === 'wilderness' ? '/photos/session-wilderness.jpg' : '/photos/session-preparedness.jpg',
        alt: course.id === 'wilderness'
          ? t('學員在郊野課堂', 'Learners on a field day')
          : t('學員在課室討論', 'Learners in a classroom'),
      }
    }),
    ...lessons.map((lesson) => ({
      key: lesson.id,
      to: `/learn/${lesson.id}`,
      title: lesson.title,
      photo: lesson.photo,
      alt: lesson.photoAlt,
    })),
  ]

  return (
    <>
      <section className="home-hero">
        <div className="home-hero-frame">
          <div className="home-hero-card">
            <h1>{t('現代挪亞方舟', 'Modern Noah’s Ark')}</h1>
            <p>
              {t(
                '我們是防災教育組織，服務住戶、學校與職場。事先準備，並在災害前照顧同住的人與鄰舍。',
                'We are a preparedness organisation for households, schools, and workplaces. Prepare early, and look after the people you live with and your neighbours.',
              )}
            </p>
            <div className="hero-actions">
              <LocaleLink className="btn btn-primary" to="/about"><UiIcon name="people" />{t('認識我們', 'About us')}</LocaleLink>
              <LocaleLink className="btn-text" to="/organizations"><UiIcon name="handshake" /><span>{t('機構合作', 'For organisations')}</span></LocaleLink>
            </div>
            <div style={{ marginTop: '0.8rem' }}>
              <SpeakButton text={heroText} />
            </div>
          </div>
          <img className="home-hero-photo" src="/photos/banner-home.jpg" alt={t('導師與學員在課室', 'An instructor with learners')} />
        </div>
      </section>

      <section className="section">
        <div className="container home-pick">
          <div className="home-pick-copy">
            <h2>{t('工作坊與課程', 'Workshops and courses')}</h2>
            <p>{t('兩門工作坊，四門一日課程。', 'Two workshops and four one-day courses.')}</p>
          </div>
          <div className="home-pick-grid">
            {picks.map((item) => (
              <LocaleLink className="home-tile" key={item.key} to={item.to}>
                <img src={item.photo} alt={item.alt} />
                <span className="home-tile-label">
                  <strong>{item.title}</strong>
                  <span aria-hidden="true">→</span>
                </span>
              </LocaleLink>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>{t('最新消息', 'News')}</h2>
          <div className="news-list">
            {news.map((item) => {
              const copy = item[locale]
              return (
                <LocaleLink className="news-item" key={item.id} to={item.to}>
                  <time className="news-date" dateTime={item.date}>{formatNewsDate(item.date, locale)}</time>
                  <div>
                    <h3>{copy.title}</h3>
                    <p className="muted">{copy.body}</p>
                  </div>
                </LocaleLink>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>{t('課程對象', 'Who the courses are for')}</h2>
          <div className="card-grid three">
            <LocaleLink className="card" to="/courses">
              <h3>{t('住戶', 'Households')}</h3>
              <p>{t('為同住家人報讀工作坊，或先上一門一日課程。', 'Join a workshop with the people you live with, or start with a one-day course.')}</p>
            </LocaleLink>
            <LocaleLink className="card" to="/organizations">
              <h3>{t('學校與職場', 'Schools and workplaces')}</h3>
              <p>{t('可另約工作坊或一日課程。', 'A workshop or a one-day course can be booked separately.')}</p>
            </LocaleLink>
            <LocaleLink className="card" to="/organizations">
              <h3>{t('社區', 'Neighbourhoods')}</h3>
              <p>{t('社區團體可安排一次到場的防災課。', 'A community group can arrange one on-site preparedness session.')}</p>
            </LocaleLink>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>{t('導師', 'Instructors')}</h2>
          <FaceRow />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <h2>{t('學員怎麼說', 'What learners say')}</h2>
          <Voices page="home" />
          <img className="band-photo" src="/photos/activity-group.jpg" alt={t('課堂結束後的學員合照', 'Learners together after a class')} style={{ marginTop: '1.4rem' }} />
        </div>
      </section>

      <section className="section">
        <div className="container trust-row">
          <div className="icon-wrap" style={{ margin: 0 }} aria-hidden="true">
            <svg width="28" height="28" viewBox="0 0 28 28"><path d="M14 4 6 7.5v7.2c0 5 3.6 8.2 8 9.3 4.4-1.1 8-4.3 8-9.3V7.5L14 4Z" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
          </div>
          <div>
            <h2>{t('防災教育', 'Preparedness education')}</h2>
            <p>
              {t(
                '公開內容以防災教育為本，不要求任何信仰。實際行動請同時遵從當地官方指示。',
                'Public material is practical preparedness. It asks for no faith. Follow local official instructions as well.',
              )}
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
