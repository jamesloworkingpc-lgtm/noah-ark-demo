import { Link } from 'react-router-dom'
import SpeakButton from '../components/SpeakButton.jsx'
import { IconEar, IconList, IconPrint, IconQuake, IconStorm, IconFire, IconIndustry, WaveHero } from '../components/Icons.jsx'
import { useLocalStorage } from '../hooks/useLocalStorage.js'

const HERO_TEXT =
  '災難來之前，先為家人準備好。現代挪亞方舟：用你的語言，一步一步學防災、備應急包、訂家庭撤離計劃。'

export default function Home() {
  const [signup, setSignup] = useLocalStorage('noah-ark-signup', { name: '', email: '', done: false })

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
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <p className="eyebrow">現代挪亞方舟</p>
            <h1>災難來之前，先為家人準備好</h1>
            <p className="lede">
              現代挪亞方舟：用你的語言，一步一步學防災、備應急包、訂家庭撤離計劃。
            </p>
            <div className="hero-actions">
              <Link className="btn btn-primary" to="/plan">免費產生我的家庭計劃</Link>
              <Link className="btn btn-secondary" to="/bag">開始個人化逃生包</Link>
              <Link className="btn-text" to="/learn">瀏覽災害學習</Link>
            </div>
            <div style={{ marginTop: '1rem' }}>
              <SpeakButton text={HERO_TEXT} />
            </div>
          </div>
          <WaveHero className="illu" />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="card-grid three">
            <article className="value-card">
              <div className="icon-wrap"><IconList /></div>
              <h2>一分鐘得到專屬清單</h2>
              <p className="muted">按地區、家人與寵物條件，產生屬於你家的計劃與逃生包清單。</p>
            </article>
            <article className="value-card">
              <div className="icon-wrap"><IconPrint /></div>
              <h2>可列印、可帶走</h2>
              <p className="muted">一頁紙家庭計劃與打包清單，放進抽屜或貼在冰箱，停電也用得着。</p>
            </article>
            <article className="value-card">
              <div className="icon-wrap"><IconEar /></div>
              <h2>字夠大、也聽得到</h2>
              <p className="muted">可切換長輩大字版，重要步驟可朗讀，讓更多家人一起準備。</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>從常見災害開始學</h2>
            <Link to="/learn">觀看全部課程</Link>
          </div>
          <div className="card-grid four">
            <Link className="lesson-card" to="/learn/earthquake">
              <div className="icon-wrap"><IconQuake /></div>
              <h3>地震</h3>
              <p className="muted">趴下、掩護、穩住，再沿安全路線離開。</p>
            </Link>
            <Link className="lesson-card" to="/learn/typhoon-flood">
              <div className="icon-wrap"><IconStorm /></div>
              <h3>颱風／洪水</h3>
              <p className="muted">讀懂預警，絕不涉水穿越急流。</p>
            </Link>
            <Link className="lesson-card" to="/learn/fire">
              <div className="icon-wrap"><IconFire /></div>
              <h3>火災</h3>
              <p className="muted">先逃再報，走樓梯，低姿前進。</p>
            </Link>
            <Link className="lesson-card" to="/learn/industrial">
              <div className="icon-wrap"><IconIndustry /></div>
              <h3>工業事故</h3>
              <p className="muted">先判斷該走還是就地避難。</p>
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container preview-block preview-grid">
          <div className="plan-thumb" aria-label="家庭計劃樣本預覽">
            <h3>家庭防災計劃（樣本）</h3>
            <dl>
              <dt>地區</dt><dd>香港市區 · 高層住宅</dd>
              <dt>集合點</dt><dd>地下大堂出口旁的公園入口</dd>
              <dt>聯絡</dt><dd>家人、鄰居、區外親友</dd>
              <dt>演練</dt><dd>風季前檢查物資，每半年走一次樓梯</dd>
            </dl>
            <div className="badge-row">
              <span className="badge">可列印</span>
              <span className="badge sand">可下載</span>
            </div>
          </div>
          <div>
            <h2>一頁紙，全家看得懂</h2>
            <p className="muted">把緊急聯絡、撤離路線、集合點與分工寫在同一頁。無需登入，資料只保存在你的瀏覽器。</p>
            <Link className="btn btn-primary" to="/plan">免費產生我的家庭計劃</Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container trust-row">
          <div className="icon-wrap" style={{ margin: 0 }} aria-hidden="true">
            <svg width="28" height="28" viewBox="0 0 28 28"><path d="M14 4 6 7.5v7.2c0 5 3.6 8.2 8 9.3 4.4-1.1 8-4.3 8-9.3V7.5L14 4Z" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
          </div>
          <div>
            <h2>核心內容中立、科學防災</h2>
            <p>
              「挪亞方舟」象徵事先準備、彼此照顧。公開課程以科學防災為本，不要求任何信仰。
              課程方向對齊國際減災教育的公開倡議（例如 UNDRR、紅十字會風格的公眾防災教育），本站並非上述機構的官方合作、認可或認證。
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container signup">
          <h2>五日防災短課</h2>
          <p className="muted">留下姓名與電郵，示範登記只儲存在本機瀏覽器，不會發送到伺服器。</p>
          {signup.done ? (
            <p className="notice-ok" role="status">
              已記下{signup.name ? ` ${signup.name} 的` : ''}示範登記。正式網站啟用後，才會寄出五日短課。
            </p>
          ) : (
            <form className="stack" onSubmit={onSignup} style={{ maxWidth: '32rem' }}>
              <div>
                <label htmlFor="signup-name">姓名</label>
                <input id="signup-name" name="name" type="text" autoComplete="name" required />
              </div>
              <div>
                <label htmlFor="signup-email">電郵</label>
                <input id="signup-email" name="email" type="email" autoComplete="email" required />
              </div>
              <button className="btn btn-secondary" type="submit">示範登記</button>
            </form>
          )}
        </div>
      </section>
    </>
  )
}
