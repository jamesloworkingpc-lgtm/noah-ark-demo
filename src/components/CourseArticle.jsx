import { useState } from 'react'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import Voices from './Voices.jsx'
import UiIcon from './UiIcon.jsx'
import { LocaleLink, useLocale } from '../locale.jsx'

const MEDIA = {
  wilderness: {
    activity: '/photos/activity-group.jpg',
    alt: ['學員在郊野小徑上合照', 'Learners together on a country-park path'],
  },
  preparedness: {
    activity: '/photos/activity-learn.jpg',
    alt: ['學員在課室討論家庭計劃', 'Learners discussing a family plan in a classroom'],
  },
}

export default function CourseArticle({ course, heading = 'h1' }) {
  const { locale, t } = useLocale()
  const [signup, setSignup] = useLocalStorage(`noah-ark-course-${course.id}`, { name: '', email: '', done: false })
  const [open, setOpen] = useState(0)
  const copy = course[locale]
  const media = MEDIA[course.id]
  const Heading = heading
  const nameId = `${course.id}-name`
  const emailId = `${course.id}-email`

  const onSignup = (event) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    setSignup({
      name: String(data.get('name') || '').trim(),
      email: String(data.get('email') || '').trim(),
      done: true,
    })
  }

  return (
    <article id={course.id}>
      <section className="studio-banner">
        {media && <img className="studio-banner-photo" src={media.activity} alt={t(media.alt[0], media.alt[1])} />}
        <div className="studio-split">
          <div className="studio-split-copy">
            <p className="studio-kicker">
              {heading === 'h1' ? <LocaleLink to="/courses">{t('工作坊', 'Workshops')}</LocaleLink> : t('工作坊', 'Workshop')}
            </p>
            <Heading className="studio-display">{copy.title}</Heading>
            <p className="studio-lede">{copy.summary}</p>
            <p>{copy.audience}</p>
          </div>
          <aside className="studio-split-panel" aria-label={t('開課資料', 'Course details')}>
            <p className="studio-panel-label">{t('學費', 'Fee')}</p>
            <p className="studio-fee">{copy.sessions[0].fee}</p>
            <p>{copy.sessions[0].when}</p>
            <p>{copy.sessions[0].where}</p>
            <a className="studio-btn" href={`#enrol-${course.id}`}><UiIcon name="pencil" />{t('報名', 'Enrol')}</a>
          </aside>
        </div>
      </section>

      <section className="studio-dark">
        <div className="studio-wrap studio-block">
          <h2>{t('課程成果', 'What the course covers')}</h2>
          <ul className="studio-checks">
            {copy.takeaways.map((item) => (
              <li key={item}><span aria-hidden="true">✓</span>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="studio-wrap studio-block">
        <h2>{t('班別', 'Sessions')}</h2>
        <div className="studio-sessions">
          {copy.sessions.map((session) => (
            <article key={session.id}>
              <h3>{session.name}</h3>
              <dl>
                <div><dt>{t('時間', 'When')}</dt><dd>{session.when}</dd></div>
                <div><dt>{t('地點', 'Where')}</dt><dd>{session.where}</dd></div>
                <div><dt>{t('學費', 'Fee')}</dt><dd>{session.fee}</dd></div>
                <div><dt>{t('對象', 'Who')}</dt><dd>{session.who}</dd></div>
              </dl>
              <ul>
                {session.points.map((point) => <li key={point}>{point}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {copy.modules?.length > 0 && (
        <section className="studio-wrap studio-block">
          <h2>{t('八個單元', 'Eight units')}</h2>
          <ol className="studio-modules">
            {copy.modules.map((mod, index) => (
              <li key={mod.title}>
                <span>{index + 1}</span>
                <div>
                  <h3>{mod.title}</h3>
                  <p>{mod.body}</p>
                  {mod.to && <LocaleLink to={mod.to}>{mod.link}</LocaleLink>}
                </div>
              </li>
            ))}
          </ol>
        </section>
      )}

      <section className="studio-wrap studio-block">
        <h2>{t('問答', 'Questions')}</h2>
        <div className="studio-faq">
          {copy.faq.map((item, index) => (
            <div key={item.q}>
              <button
                type="button"
                aria-expanded={open === index}
                onClick={() => setOpen(open === index ? -1 : index)}
              >
                <span>{item.q}</span>
                <span className="chevron"><UiIcon name="chevron-down" /></span>
              </button>
              {open === index && <p>{item.a}</p>}
            </div>
          ))}
        </div>
      </section>

      <section className="studio-wrap studio-block">
        <h2>{t('學員怎麼說', 'What learners say')}</h2>
        <Voices page={course.id} />
      </section>

      <section className="studio-wrap studio-block" id={`enrol-${course.id}`}>
        <h2>{t('報名', 'Enrol')}</h2>
        <p>{t('留下姓名和電郵，我們會就所選班別與你聯絡。', 'Leave your name and email. We will contact you about the session you choose.')}</p>
        {signup.done ? (
          <p className="studio-status" role="status">
            {t(
              `我們已收到${signup.name ? ` ${signup.name} 的` : ''}報名。`,
              `We have received${signup.name ? ` ${signup.name}’s` : ''} enrolment.`,
            )}
          </p>
        ) : (
          <form className="studio-form" onSubmit={onSignup}>
            <label htmlFor={nameId}>{t('姓名', 'Name')}</label>
            <input id={nameId} name="name" type="text" autoComplete="name" required />
            <label htmlFor={emailId}>{t('電郵', 'Email')}</label>
            <input id={emailId} name="email" type="email" autoComplete="email" required />
            <button className="studio-btn" type="submit"><UiIcon name="send" />{t('提交報名', 'Submit enrolment')}</button>
          </form>
        )}
      </section>
    </article>
  )
}
