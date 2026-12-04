import { useParams } from 'react-router-dom'
import Quiz from '../components/Quiz.jsx'
import SpeakButton from '../components/SpeakButton.jsx'
import { lessonsFor } from '../data/lessons.js'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import UiIcon from '../components/UiIcon.jsx'
import { LocaleLink, LocaleNavigate, useLocale } from '../locale.jsx'

export default function Lesson() {
  const { id } = useParams()
  const { locale, t } = useLocale()
  const lesson = lessonsFor(locale).lessons.find((item) => item.id === id)
  const [signup, setSignup] = useLocalStorage(`noah-ark-course-${id || 'none'}`, { name: '', email: '', done: false })
  if (!lesson) return <LocaleNavigate to="/learn" replace />

  const nameId = `${lesson.id}-name`
  const emailId = `${lesson.id}-email`
  const printChecklist = () => window.print()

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
    <div className="studio">
      <section className="studio-split">
        <div className="studio-split-copy">
          <p className="studio-kicker">
            <LocaleLink to="/learn">{t('課程', 'Courses')}</LocaleLink>
          </p>
          <h1 className="studio-display">{lesson.title}</h1>
          <p className="studio-lede">{lesson.summary}</p>
          <p>{lesson.who}</p>
        </div>
        <aside className="studio-split-panel" aria-label={t('開課資料', 'Course details')}>
          <p className="studio-panel-label">{t('學費', 'Fee')}</p>
          <p className="studio-fee">{lesson.fee}</p>
          <p>{lesson.when}</p>
          <p>{lesson.where}</p>
          <a className="studio-btn" href={`#enrol-${lesson.id}`}><UiIcon name="pencil" />{t('報名', 'Enrol')}</a>
        </aside>
      </section>

      <figure className="studio-photo">
        <img src={lesson.photo} alt={lesson.photoAlt} />
      </figure>

      <section className="studio-wrap studio-block prose">
        <p className="muted">{t('本課結構：', 'This course: ')}{lesson.structure.join(' → ')}</p>
        {lesson.sections.map((section) => (
          <section key={section.heading}>
            <h2>{section.heading}</h2>
            <SpeakButton text={`${section.heading}。${section.body.join('')}`} />
            {section.body.map((para) => <p key={para}>{para}</p>)}
          </section>
        ))}
      </section>

      <section className="print-sheet studio-wrap studio-block">
        <h2>{lesson.title}{t('準備清單', ' checklist')}</h2>
        <ul className="check-list">
          {lesson.checklist.map((item) => (
            <li key={item}>
              <input type="checkbox" id={`${lesson.id}-${item}`} />
              <label htmlFor={`${lesson.id}-${item}`}>{item}</label>
            </li>
          ))}
        </ul>
        <p className="disclaimer">{t('本清單僅供教育用途，請同時遵從當地政府與救援單位指示。', 'This list is for education. Also follow local government and rescue services.')}</p>
        <div className="toolbar no-print" style={{ marginTop: '1rem' }}>
          <button type="button" className="btn btn-primary" onClick={printChecklist}><UiIcon name="print" />{t('列印／下載清單', 'Print or save the list')}</button>
        </div>
      </section>

      <div className="studio-wrap studio-block">
        <Quiz lessonId={lesson.id} questions={lesson.quiz} />
      </div>

      <section className="studio-wrap studio-block" id={`enrol-${lesson.id}`}>
        <h2>{t('報名', 'Enrol')}</h2>
        <p>{t('留下姓名和電郵，我們會就這個班別與你聯絡。', 'Leave your name and email. We will contact you about this session.')}</p>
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
    </div>
  )
}
