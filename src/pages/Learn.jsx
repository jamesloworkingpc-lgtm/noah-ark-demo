import PageBanner from '../components/PageBanner.jsx'
import { lessonsFor } from '../data/lessons.js'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import { LocaleLink, useLocale } from '../locale.jsx'

export default function Learn() {
  const { locale, t } = useLocale()
  const { lessons } = lessonsFor(locale)
  const [resilience] = useLocalStorage('noah-ark-resilience', { scores: {} })

  return (
    <div className="studio">
      <PageBanner
        kicker={t('課程', 'Courses')}
        title={t('四門一日課程', 'Four one-day courses')}
        photo="/photos/activity-learn.jpg"
        alt={t('學員在課室上課', 'Learners in a classroom')}
      >
        <p className="studio-lede">
          {t(
            '地震、颱風／洪水、火災、工業事故。課室在九龍，每門學費 HK$480。',
            'Earthquake, typhoon and flood, fire, and industrial incidents. Each day is in Kowloon. The fee is HK$480.',
          )}
        </p>
      </PageBanner>
      <div className="studio-wrap studio-block" style={{ paddingTop: 0 }}>
        <div className="card-grid two">
          {lessons.map((lesson) => {
            const score = resilience.scores?.[lesson.id]
            return (
              <LocaleLink className="lesson-card course-tile" key={lesson.id} to={`/learn/${lesson.id}`}>
                <img src={lesson.photo} alt={lesson.photoAlt} />
                <div className="course-tile-body">
                  <h2>{lesson.title}</h2>
                  <p className="muted">{lesson.when}</p>
                  <p>{lesson.where}</p>
                  <p>{lesson.fee}</p>
                  {typeof score === 'number' && <p className="muted">{t('測驗', 'Quiz')} {score}/3</p>}
                </div>
              </LocaleLink>
            )
          })}
        </div>
      </div>
    </div>
  )
}
