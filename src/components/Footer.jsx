import { Link } from 'react-router-dom'

export default function Footer({ kids }) {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-grid">
          <div>
            <strong>現代挪亞方舟</strong>
            <p>為每個家庭與社區提供可落地的防災教育與應急工具。</p>
            <p>目前提供繁體中文，其他語言稍後推出。</p>
          </div>
          <div className="footer-links">
            <Link to="/about">認識我們</Link>
            <Link to="/learn">災害學習</Link>
            <Link to="/plan">家庭計劃</Link>
            <Link to="/bag">逃生包</Link>
            <Link to="/resources">資源下載</Link>
            {kids ? <Link to="/">回到主站</Link> : <Link to="/kids">兒童版</Link>}
          </div>
          <div className="footer-links">
            <span>聯絡我們（示範，尚未啟用）</span>
            <a href="mailto:hello@noahark.example">hello@noahark.example</a>
            <Link to="/organizations">機構合作</Link>
            <Link to="/care">關懷模組（可選）</Link>
          </div>
        </div>
        <div className="footer-meta">
          本計劃僅供教育用途，請同時遵從當地政府與救援單位指示。本站不取代官方預警或現場指揮。課程方向對齊國際減災教育的公開倡議（例如 UNDRR、紅十字會風格的公眾防災教育），本站並非上述機構的官方合作、認可或認證。
        </div>
      </div>
    </footer>
  )
}
