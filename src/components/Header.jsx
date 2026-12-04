import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { localizePath } from '../i18n.js'
import { LocaleLink, LocaleNavLink, useLocale } from '../locale.jsx'
import { ArkLogo, FlagHk, FlagUk } from './Icons.jsx'
import UiIcon from './UiIcon.jsx'

export default function Header({ kids }) {
  const { locale, barePath, t } = useLocale()
  const [open, setOpen] = useState(false)
  const [menu, setMenu] = useState(null)
  const headerRef = useRef(null)
  const location = useLocation()
  const groups = [
    {
      id: 'learn',
      label: t('學習', 'Learn'),
      items: [
        { to: '/learn', label: t('課程', 'Courses'), icon: 'book' },
        { to: '/courses', label: t('工作坊', 'Workshops'), icon: 'board' },
      ],
    },
    {
      id: 'prepare',
      label: t('準備', 'Prepare'),
      items: [
        { to: '/plan', label: t('家庭計劃', 'Family plan'), icon: 'clipboard' },
        { to: '/bag', label: t('逃生包', 'Go bag'), icon: 'bag' },
        { to: '/family', label: t('家庭團隊', 'Household team'), icon: 'people' },
        { to: '/resources', label: t('資源下載', 'Printables'), icon: 'download' },
      ],
    },
    {
      id: 'about',
      label: t('關於', 'About'),
      items: [
        { to: '/about', label: t('認識我們', 'About'), icon: 'people' },
        { to: '/organizations', label: t('機構合作', 'Organisations'), icon: 'handshake' },
        { to: '/contact', label: t('聯絡我們', 'Contact'), icon: 'mail' },
      ],
    },
  ]
  const languageSwitch = (
    <div className="lang-switch" role="group" aria-label={t('語言', 'Language')}>
      <Link
        to={localizePath('zh-Hant', barePath)}
        aria-current={locale !== 'en' ? 'page' : undefined}
        aria-label={t('繁體中文', 'Traditional Chinese')}
        title={t('繁體中文', 'Traditional Chinese')}
      >
        <FlagHk className="lang-flag" />
      </Link>
      <Link
        to={localizePath('en', barePath)}
        aria-current={locale === 'en' ? 'page' : undefined}
        aria-label="English"
        title="English"
      >
        <FlagUk className="lang-flag" />
      </Link>
    </div>
  )
  const [menuPath, setMenuPath] = useState(location.pathname)
  if (menuPath !== location.pathname) {
    setMenuPath(location.pathname)
    setOpen(false)
    setMenu(null)
  }

  useEffect(() => {
    const onPointer = (event) => {
      if (!headerRef.current?.contains(event.target)) setMenu(null)
    }
    const onKey = (event) => {
      if (event.key === 'Escape') setMenu(null)
    }
    document.addEventListener('pointerdown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [])

  return (
    <header className="site-header" ref={headerRef}>
      <div className="header-inner">
        <LocaleLink to={kids ? '/kids' : '/'} className="brand">
          <ArkLogo className="brand-mark" />
          <span className="brand-text">
            {t('現代挪亞方舟', 'Modern Noah’s Ark')}
            <small>{kids ? t('兒童版', 'For children') : t('防災教育與應急工具', 'Preparedness lessons and tools')}</small>
          </span>
        </LocaleLink>

        {!kids && (
          <nav className="primary-nav" aria-label={t('主要', 'Primary')}>
            {groups.map((group) => {
              const current = group.items.some((item) => barePath === item.to || barePath.startsWith(`${item.to}/`))
              return (
                <div className="nav-drop" key={group.id}>
                  <button
                    type="button"
                    aria-expanded={menu === group.id}
                    aria-controls={`menu-${group.id}`}
                    className={current ? 'is-current' : undefined}
                    onClick={() => setMenu(menu === group.id ? null : group.id)}
                  >
                    {group.label}
                    <span className="chevron"><UiIcon name="chevron-down" /></span>
                  </button>
                  {menu === group.id && (
                    <div className="nav-drop-panel" id={`menu-${group.id}`} role="group" aria-label={group.label}>
                      {group.items.map((item) => (
                        <LocaleNavLink key={item.to} to={item.to} onClick={() => setMenu(null)}>
                          <UiIcon name={item.icon} />
                          {item.label}
                        </LocaleNavLink>
                      ))}
                    </div>
                  )}
                </div>
              )
            })}
          </nav>
        )}

        <div className="header-tools">
          {languageSwitch}
          {kids && <LocaleLink to="/" className="btn btn-ghost"><UiIcon name="home" />{t('回到主站', 'Main site')}</LocaleLink>}
        </div>

        {!kids && (
          <button
            type="button"
            className="nav-toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <UiIcon name={open ? 'close' : 'menu'} />
            {open ? t('關閉選單', 'Close menu') : t('選單', 'Menu')}
          </button>
        )}
      </div>

      {!kids && (
        <div id="mobile-menu" className={`mobile-panel${open ? ' open' : ''}`}>
          <div className="container">
            {groups.map((group) => (
              <div key={group.id}>
                <p className="mobile-group-label">{group.label}</p>
                {group.items.map((item) => (
                  <LocaleNavLink key={item.to} to={item.to}>
                    <UiIcon name={item.icon} />
                    {item.label}
                  </LocaleNavLink>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}
