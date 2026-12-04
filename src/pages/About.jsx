import PageBanner from '../components/PageBanner.jsx'
import { useLocale } from '../locale.jsx'

const TEAM = [
  { photo: '/photos/about-karen.jpg', name: ['陳可恩', 'Karen Chan'], role: ['課程總監，香港', 'Course director, Hong Kong'] },
  { photo: '/photos/about-hoyin.jpg', name: ['林浩然', 'Ho-yin Lam'], role: ['野外導師，香港', 'Field instructor, Hong Kong'] },
  { photo: '/photos/about-amira.jpg', name: ['Amira Hassan', 'Amira Hassan'], role: ['社區培訓，開羅', 'Community training, Cairo'] },
  { photo: '/photos/about-david.jpg', name: ['David Okonkwo', 'David Okonkwo'], role: ['應急計劃，拉各斯', 'Response planning, Lagos'] },
  { photo: '/photos/about-priya.jpg', name: ['Priya Nair', 'Priya Nair'], role: ['家庭準備，新加坡', 'Household preparedness, Singapore'] },
  { photo: '/photos/about-elena.jpg', name: ['Elena Vogt', 'Elena Vogt'], role: ['機構培訓，柏林', 'Organisation training, Berlin'] },
]

export default function About() {
  const { t } = useLocale()
  return (
    <>
    <PageBanner
      kicker={t('認識我們', 'About')}
      title={t('防災教育與應急工具', 'Preparedness lessons and tools')}
      photo="/photos/hero-briefing.jpg"
      alt={t('學員圍桌檢視準備文件', 'Learners reviewing preparedness papers around a table')}
    >
      <p className="studio-lede">{t(
        '現代挪亞方舟為住戶、學校與職場提供一日課程、工作坊、家庭應變計劃和逃生包清單。',
        'Modern Noah’s Ark offers one-day courses, workshops, a family response plan, and a go-bag list.',
      )}</p>
    </PageBanner>
    <div className="container page-hero">
      <div className="prose">
        <h2>{t('我們是誰', 'Who we are')}</h2>
        <p>{t(
          '現代挪亞方舟為住戶、學校與職場提供一日課程、工作坊、家庭應變計劃和逃生包清單。公開頁提供繁體中文與英文。',
          'Modern Noah’s Ark offers one-day courses, workshops, a family response plan, and a go-bag list for households, schools, and workplaces. Public pages are in Traditional Chinese and English.',
        )}</p>
        <h2>{t('名稱', 'The name')}</h2>
        <p>{t(
          '「挪亞方舟」指事先準備，以及在災害前照顧同住的人與鄰舍。公開內容以防災教育為本，不要求任何信仰。',
          'The ark means preparing early, and looking after the people you live with and your neighbours. Public pages are practical and ask for no faith.',
        )}</p>
        <h2>{t('導師', 'Instructors')}</h2>
        <p>{t(
          '課程由不同城市的導師編寫與授課，內容對照住戶可以執行的步驟。',
          'Courses are written and taught by instructors in different cities. The material stays with steps a household can carry out.',
        )}</p>
      </div>
      <div className="team-grid">
        {TEAM.map((person) => (
          <figure className="team-card" key={person.photo}>
            <img src={person.photo} alt={t(person.name[0], person.name[1])} />
            <figcaption>
              <strong>{t(person.name[0], person.name[1])}</strong>
              <span>{t(person.role[0], person.role[1])}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
    </>
  )
}
