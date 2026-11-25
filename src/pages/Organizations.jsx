import { Link } from 'react-router-dom'
import { useLocalStorage } from '../hooks/useLocalStorage.js'

export default function Organizations() {
  const [sent, setSent] = useLocalStorage('noah-ark-org-contact', { done: false, org: '' })

  const onSubmit = (event) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    setSent({ done: true, org: String(data.get('org') || '').trim() })
  }

  return (
    <div className="container page-hero">
      <p className="eyebrow">機構合作</p>
      <h1>讓學校、職場與社區一起準備</h1>
      <p className="lede">這個頁面只提供合作說明與聯絡表單。管理後台、批量賬戶與證書功能會在稍後版本考慮，本示範不會包含後台。</p>

      <div className="card-grid three">
        <article className="card">
          <h2>批量帳號（稍後）</h2>
          <p>學校、企業或機構可為學員或同事開通學習進度追蹤。</p>
        </article>
        <article className="card">
          <h2>培訓紀錄與證書（稍後）</h2>
          <p>完成短課後可保存內部紀錄。本站現階段不發出任何官方證書，也不使用第三方認證標誌。</p>
        </article>
        <article className="card">
          <h2>可選的白牌介面（稍後）</h2>
          <p>機構若需要以自己的名稱展示教材，可再商談，不會改變公開站的中立內容。</p>
        </article>
      </div>

      <div className="signup" style={{ marginTop: '2rem' }}>
        <h2>聯絡我們</h2>
        {sent.done ? (
          <p className="notice-ok" role="status">
            已在本機記下{sent.org ? `「${sent.org}」的` : ''}示範查詢。正式網站啟用後，才會有專人回覆。
          </p>
        ) : (
          <form className="stack" onSubmit={onSubmit} style={{ maxWidth: '36rem' }}>
            <div>
              <label htmlFor="org">機構名稱</label>
              <input id="org" name="org" type="text" required />
            </div>
            <div>
              <label htmlFor="orgType">機構類型</label>
              <select id="orgType" name="orgType" required>
                <option value="school">學校</option>
                <option value="work">職場／企業</option>
                <option value="faith">教會或信仰團體</option>
                <option value="ngo">非政府組織或社區團體</option>
                <option value="other">其他</option>
              </select>
            </div>
            <div>
              <label htmlFor="contact">聯絡人電郵</label>
              <input id="contact" name="contact" type="email" required />
            </div>
            <div>
              <label htmlFor="message">想了解的內容</label>
              <textarea id="message" name="message" required placeholder="例如：想為員工舉辦短課，或了解機構帳號。" />
            </div>
            <button className="btn btn-secondary" type="submit">送出示範查詢</button>
          </form>
        )}
      </div>

      <p className="hint" style={{ marginTop: '1.5rem' }}>
        信仰團體可選擇啟用「社區關懷模組」，預設為關閉，一般訪客不會在主要導覽看到相關內容。
        如需預覽該可選模組，請前往 <Link to="/care">關懷模組（可選）</Link>。
      </p>
    </div>
  )
}
