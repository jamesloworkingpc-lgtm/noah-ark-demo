import courses from '../data/courses.json'
import UiIcon from '../components/UiIcon.jsx'
import { LocaleLink, useLocale } from '../locale.jsx'

const PHOTOS = {
  wilderness: {
    src: '/photos/session-wilderness.jpg',
    alt: ['學員走在郊野小徑上', 'Learners on a country-park path'],
  },
  preparedness: {
    src: '/photos/session-preparedness.jpg',
    alt: ['學員在課室討論家庭計劃', 'Learners discussing a family plan in a classroom'],
  },
}

export default function Courses() {
  const { locale, t } = useLocale()

  return (
    <div className="studio">
      <div className="studio-wrap studio-hero">
        <p className="studio-kicker">{t('工作坊', 'Workshops')}</p>
        <h1 className="studio-display">{t('兩門工作坊', 'Two workshops')}</h1>
        <p className="studio-lede">
          {t(
            '並排比較野外求生體驗與社區防災工坊的日期、地點和學費。',
            'Compare the wilderness field experience and the community workshop: dates, places, and fees.',
          )}
        </p>
      </div>
      <div className="workshop-pair">
        {courses.map((course) => {
          const copy = course[locale]
          const photo = PHOTOS[course.id]
          return (
            <article className="workshop-panel" key={course.id} id={course.id}>
              <img src={photo.src} alt={t(photo.alt[0], photo.alt[1])} />
              <div className="workshop-panel-body">
                <h2>{copy.title}</h2>
                <p>{copy.summary}</p>
                <p className="muted">{copy.audience}</p>
                <div className="workshop-sessions">
                  {copy.sessions.map((session) => (
                    <section key={session.id}>
                      <h3>{session.name}</h3>
                      <p>{session.when}</p>
                      <p>{session.where}</p>
                      <p>{session.fee}</p>
                      <p className="muted">{session.who}</p>
                    </section>
                  ))}
                </div>
                <LocaleLink className="studio-btn" to={`/courses/${course.id}`}><UiIcon name="eye" />{t('查看這門工作坊', 'Open this workshop')}</LocaleLink>
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}
