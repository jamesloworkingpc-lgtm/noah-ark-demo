import { useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { usePreferences } from '../context/Preferences.jsx'
import { ArkLogo } from './Icons.jsx'

const NAV = [
  { to: '/', label: '首頁' },
  { to: '/about', label: '認識我們' },
  { to: '/learn', label: '災害學習' },
  { to: '/plan', label: '家庭計劃' },
  { to: '/bag', label: '逃生包' },
  { to: '/family', label: '家庭團隊' },
  { to: '/organizations', label: '機構合作' },
  { to: '/resources', label: '資源下載' },
]

export default function Header({ kids }) {
  const { largeType, toggleLargeType } = usePreferences()
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const [menuPath, setMenuPath] = useState(location.pathname)
  if (menuPath !== location.pathname) {
    setMenuPath(location.pathname)
    setOpen(false)
  }

  const typeToggle = (
    <button
      type="button"
      className="toggle"
      onClick={toggleLargeType}
      aria-pressed={largeType}
      aria-label={largeType ? '切換為標準版' : '切換為長輩大字版'}
    >
      <span className={largeType ? '' : 'on'}>標準版</span>
      <span className={largeType ? 'on' : ''}>長輩大字版</span>
    </button>
  )

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link to={kids ? '/kids' : '/'} className="brand">
          <ArkLogo className="brand-mark" />
          <span className="brand-text">
            現代挪亞方舟
            <small>{kids ? '兒童版' : '防災教育與應急工具'}</small>
          </span>
        </Link>

        {!kids && (
          <nav className="primary-nav" aria-label="主要">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        )}

        <div className="header-tools">
          {typeToggle}
          {kids ? (
            <Link to="/" className="btn btn-ghost">回到主站</Link>
          ) : (
            <>
              <Link to="/kids" className="btn btn-ghost">兒童版</Link>
              <Link to="/plan" className="btn btn-primary">免費產生家庭計劃</Link>
            </>
          )}
        </div>

        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? '關閉選單' : '選單'}
        </button>
      </div>

      <div id="mobile-menu" className={`mobile-panel${open ? ' open' : ''}`}>
        <div className="container">
          {kids ? (
            <>
              <Link to="/kids">兒童版首頁</Link>
              <Link to="/kids/quake">地震小故事</Link>
              <Link to="/kids/fire">火災小故事</Link>
              <Link to="/">回到主站</Link>
            </>
          ) : (
            NAV.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.to === '/'}>
                {item.label}
              </NavLink>
            ))
          )}
          <div style={{ marginTop: '0.6rem' }}>{typeToggle}</div>
          {!kids && (
            <>
              <Link to="/kids">兒童版</Link>
              <Link to="/plan" className="btn btn-primary" style={{ marginTop: '0.4rem' }}>
                免費產生家庭計劃
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  )
}
