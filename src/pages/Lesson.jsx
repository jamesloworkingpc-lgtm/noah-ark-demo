import { Link, Navigate, useParams } from 'react-router-dom'
import Quiz from '../components/Quiz.jsx'
import SpeakButton from '../components/SpeakButton.jsx'
import { IconFire, IconIndustry, IconQuake, IconStorm } from '../components/Icons.jsx'
import { LESSONS } from '../data/lessons.js'

const ICONS = { quake: IconQuake, storm: IconStorm, fire: IconFire, industry: IconIndustry }

export default function Lesson() {
  const { id } = useParams()
  const lesson = LESSONS.find((item) => item.id === id)
  if (!lesson) return <Navigate to="/learn" replace />

  const Icon = ICONS[lesson.icon]
  const printChecklist = () => window.print()

  return (
    <div className="container page-hero">
      <p className="eyebrow"><Link to="/learn">災害學習</Link> ／ {lesson.track === 'natural' ? '自然災害' : '人為災害'}</p>
      <h1>{lesson.title}</h1>
      <p className="lede">{lesson.summary}</p>
      <div className="toolbar no-print">
        <span className="badge">約 {lesson.minutes} 分鐘</span>
        <SpeakButton text={lesson.speakIntro} />
      </div>

      <div className="prose" style={{ marginTop: '1.4rem' }}>
        <div className="icon-wrap" aria-hidden="true">{Icon ? <Icon /> : null}</div>
        <p className="muted">本課結構：{lesson.structure.join(' → ')}</p>
        {lesson.sections.map((section) => (
          <section key={section.heading}>
            <h2>{section.heading}</h2>
            <SpeakButton text={`${section.heading}。${section.body.join('')}`} />
            {section.body.map((para) => <p key={para}>{para}</p>)}
          </section>
        ))}
      </div>

      <section className="print-sheet" style={{ marginTop: '2rem' }}>
        <h2>{lesson.title}準備清單</h2>
        <ul className="check-list">
          {lesson.checklist.map((item) => (
            <li key={item}>
              <input type="checkbox" id={`${lesson.id}-${item}`} />
              <label htmlFor={`${lesson.id}-${item}`}>{item}</label>
            </li>
          ))}
        </ul>
        <p className="disclaimer">本清單僅供教育用途，請同時遵從當地政府與救援單位指示。</p>
        <div className="toolbar no-print" style={{ marginTop: '1rem' }}>
          <button type="button" className="btn btn-primary" onClick={printChecklist}>列印／下載清單</button>
        </div>
      </section>

      <Quiz lessonId={lesson.id} questions={lesson.quiz} />
    </div>
  )
}
