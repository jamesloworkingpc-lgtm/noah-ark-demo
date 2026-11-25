import { Link, Navigate, useParams } from 'react-router-dom'
import SpeakButton from '../components/SpeakButton.jsx'
import { KIDS_STORIES } from '../data/kids.js'
import { KidsArt } from './Kids.jsx'

export default function KidsLesson() {
  const { id } = useParams()
  const story = KIDS_STORIES.find((item) => item.id === id)
  if (!story) return <Navigate to="/kids" replace />

  return (
    <div className="container page-hero">
      <p className="eyebrow"><Link to="/kids">兒童版</Link></p>
      <h1>{story.title}</h1>
      <div className="toolbar no-print">
        <SpeakButton text={`${story.title}。${story.pages.join('')}提示：${story.tip}`} label="朗讀故事" />
      </div>
      <article className="story" style={{ marginTop: '1rem' }}>
        <KidsArt kind={story.id} />
        {story.pages.map((page) => <p key={page}>{page}</p>)}
        <div className="callout"><strong>記住：</strong>{story.tip}</div>
      </article>
      <p className="toolbar" style={{ marginTop: '1.2rem' }}>
        <Link className="btn btn-ghost" to="/kids">其他故事</Link>
        <Link className="btn btn-secondary" to="/">回到主站</Link>
      </p>
    </div>
  )
}
