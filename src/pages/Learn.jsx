import { Link } from 'react-router-dom'
import { IconFire, IconIndustry, IconQuake, IconStorm } from '../components/Icons.jsx'
import { LATER_NOTES, LESSONS, UPCOMING } from '../data/lessons.js'
import { useLocalStorage } from '../hooks/useLocalStorage.js'

const ICONS = {
  quake: IconQuake,
  storm: IconStorm,
  fire: IconFire,
  industry: IconIndustry,
}

export default function Learn() {
  const [resilience] = useLocalStorage('noah-ark-resilience', { scores: {} })
  const values = Object.values(resilience.scores || {})
  const total = values.reduce((sum, n) => sum + n, 0)
  const done = values.length

  const natural = LESSONS.filter((l) => l.track === 'natural')
  const human = LESSONS.filter((l) => l.track === 'human')

  return (
    <div className="container page-hero">
      <p className="eyebrow">災害學習</p>
      <h1>用短課建立可帶走的準備</h1>
      <p className="lede">每課約三至五分鐘，附測驗與可列印清單。復原力分數只保存在你的瀏覽器，不會公開分享。</p>
      {done > 0 && (
        <p className="score-pill">私人復原力分數：{total} 分（已完成 {done} 課測驗）</p>
      )}

      <section className="section" style={{ paddingLeft: 0, paddingRight: 0 }}>
        <p className="track-label">自然災害</p>
        <p className="muted">課程骨架：事前準備 → 預警怎麼讀 → 撤離要點 → 社區互助</p>
        <div className="card-grid two" style={{ marginTop: '1rem' }}>
          {natural.map((lesson) => (
            <LessonCard key={lesson.id} lesson={lesson} score={resilience.scores?.[lesson.id]} />
          ))}
          {UPCOMING.filter((l) => l.track === 'natural').map((item) => (
            <UpcomingCard key={item.id} item={item} />
          ))}
        </div>
        <p className="hint" style={{ marginTop: '0.8rem' }}>{LATER_NOTES.natural}</p>
      </section>

      <section className="section" style={{ paddingLeft: 0, paddingRight: 0, paddingTop: 0 }}>
        <p className="track-label">人為災害</p>
        <p className="muted">課程骨架：跑／躲／報 → 基本急救 → 資訊核實 → 心理支援入口</p>
        <div className="card-grid two" style={{ marginTop: '1rem' }}>
          {human.map((lesson) => (
            <LessonCard key={lesson.id} lesson={lesson} score={resilience.scores?.[lesson.id]} />
          ))}
          {UPCOMING.filter((l) => l.track === 'human').map((item) => (
            <UpcomingCard key={item.id} item={item} />
          ))}
        </div>
        <p className="hint" style={{ marginTop: '0.8rem' }}>{LATER_NOTES.human}</p>
      </section>
    </div>
  )
}

function LessonCard({ lesson, score }) {
  const Icon = ICONS[lesson.icon]
  return (
    <Link className="lesson-card" to={`/learn/${lesson.id}`}>
      <div className="icon-wrap">{Icon ? <Icon /> : null}</div>
      <h2>{lesson.title}</h2>
      <p className="muted">{lesson.summary}</p>
      <div className="badge-row">
        <span className="badge">約 {lesson.minutes} 分鐘</span>
        {typeof score === 'number' && <span className="badge sand">測驗 {score}/3</span>}
      </div>
    </Link>
  )
}

function UpcomingCard({ item }) {
  return (
    <article className="lesson-card soon" aria-disabled="true">
      <h2>{item.title}</h2>
      <p className="muted">{item.summary}</p>
      <div className="badge-row"><span className="badge">即將推出</span></div>
    </article>
  )
}
