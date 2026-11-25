import { Link } from 'react-router-dom'
import { RESOURCES } from '../data/resources.js'

export default function Resources() {
  return (
    <div className="container page-hero">
      <p className="eyebrow">資源下載</p>
      <h1>可列印的空白教材</h1>
      <p className="lede">以下材料為本站自行撰寫或改寫，僅供教育用途。請勿視為官方認證或政府文件。</p>
      <div className="card-grid two">
        {RESOURCES.map((item) => (
          <Link className="resource-card" key={item.id} to={`/resources/${item.id}`}>
            <h2>{item.title}</h2>
            <p className="muted">{item.summary}</p>
            <span className="badge">開啟可列印頁</span>
          </Link>
        ))}
      </div>
    </div>
  )
}
