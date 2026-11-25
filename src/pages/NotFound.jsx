import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="container page-hero">
      <h1>找不到這個頁面</h1>
      <p className="lede">也許連結已更改。你可以回到首頁，或直接使用家庭計劃與逃生包工具。</p>
      <div className="hero-actions">
        <Link className="btn btn-primary" to="/">回到首頁</Link>
        <Link className="btn btn-ghost" to="/plan">家庭計劃</Link>
        <Link className="btn btn-ghost" to="/bag">逃生包</Link>
      </div>
    </div>
  )
}
