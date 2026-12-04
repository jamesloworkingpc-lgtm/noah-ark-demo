import { useParams } from 'react-router-dom'
import SpeakButton from '../components/SpeakButton.jsx'
import { storiesFor } from '../data/kids.js'
import UiIcon from '../components/UiIcon.jsx'
import { LocaleLink, LocaleNavigate, useLocale } from '../locale.jsx'
import { KidsArt } from './Kids.jsx'

export default function KidsLesson() {
  const { id } = useParams()
  const { locale, t } = useLocale()
  const story = storiesFor(locale).find((item) => item.id === id)
  if (!story) return <LocaleNavigate to="/kids" replace />

  return (
    <div className="container page-hero">
      <p className="eyebrow"><LocaleLink to="/kids">{t('兒童版', 'For children')}</LocaleLink></p>
      <h1>{story.title}</h1>
      <div className="toolbar no-print">
        <SpeakButton text={`${story.title}. ${story.pages.join(' ')} ${story.tip}`} label={t('朗讀故事', 'Read the story')} />
      </div>
      <article className="story" style={{ marginTop: '1rem' }}>
        <KidsArt kind={story.id} />
        {story.pages.map((page) => <p key={page}>{page}</p>)}
        <div className="callout"><strong>{t('記住：', 'Remember: ')}</strong>{story.tip}</div>
      </article>
      <p className="toolbar" style={{ marginTop: '1.2rem' }}>
        <LocaleLink className="btn btn-ghost" to="/kids"><UiIcon name="book" />{t('其他故事', 'Other stories')}</LocaleLink>
        <LocaleLink className="btn btn-secondary" to="/"><UiIcon name="home" />{t('回到主站', 'Main site')}</LocaleLink>
      </p>
    </div>
  )
}
