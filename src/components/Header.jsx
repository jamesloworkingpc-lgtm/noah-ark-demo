import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { localizePath } from '../i18n.js'
import { LocaleLink, LocaleNavLink, useLocale } from '../locale.jsx'
import { ArkLogo, FlagHk, FlagUk, LangFlag } from './Icons.jsx'
import UiIcon, { IconField } from './UiIcon.jsx'

export default function Header({ kids }) {
  const { locale, barePath, t } = useLocale()
  const [open, setOpen] = useState(false)
  const [menu, setMenu] = useState(null)
  const [langQuery, setLangQuery] = useState('')
  const headerRef = useRef(null)
  const langSearchRef = useRef(null)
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
  const languages = [
    { id: 'zh-Hant', name: '繁體中文', lang: 'zh-Hant', zh: '繁體中文', en: 'Traditional Chinese', flag: 'hk', to: localizePath('zh-Hant', barePath) },
    { id: 'en', name: 'English', lang: 'en', zh: '英文', en: 'English', flag: 'uk', to: localizePath('en', barePath) },
    { id: 'zh-Hans', name: '简体中文', lang: 'zh-Hans', zh: '簡體中文', en: 'Simplified Chinese', flag: 'cn' },
    { id: 'en-US', name: 'American English', lang: 'en', zh: '美式英語', en: 'American English', flag: 'us' },
    { id: 'hi', name: 'हिन्दी', lang: 'hi', zh: '印地語', en: 'Hindi', flag: 'in' },
    { id: 'es', name: 'Español', lang: 'es', zh: '西班牙語', en: 'Spanish', flag: 'es' },
    { id: 'fr', name: 'Français', lang: 'fr', zh: '法語', en: 'French', flag: 'fr' },
    { id: 'ar', name: 'العربية', lang: 'ar', dir: 'rtl', zh: '阿拉伯語', en: 'Arabic', flag: 'sa' },
    { id: 'bn', name: 'বাংলা', lang: 'bn', zh: '孟加拉語', en: 'Bengali', flag: 'bd' },
    { id: 'pt', name: 'Português', lang: 'pt', zh: '葡萄牙語', en: 'Portuguese', flag: 'br' },
    { id: 'ru', name: 'Русский', lang: 'ru', zh: '俄語', en: 'Russian', flag: 'ru' },
    { id: 'de', name: 'Deutsch', lang: 'de', zh: '德語', en: 'German', flag: 'de' },
    { id: 'ja', name: '日本語', lang: 'ja', zh: '日語', en: 'Japanese', flag: 'jp' },
    { id: 'ko', name: '한국어', lang: 'ko', zh: '韓語', en: 'Korean', flag: 'kr' },
  ]
  const langNeedle = langQuery.trim().toLowerCase()
  const visibleLanguages = languages.filter((item) => (
    !langNeedle
    || item.name.toLowerCase().includes(langNeedle)
    || item.zh.toLowerCase().includes(langNeedle)
    || item.en.toLowerCase().includes(langNeedle)
  ))
  const languageFlag = (code) => {
    if (code === 'hk') return <FlagHk className="lang-flag" />
    if (code === 'uk') return <FlagUk className="lang-flag" />
    return <LangFlag code={code} className="lang-flag" />
  }
  const languageSwitch = (
    <div className="lang-switch">
      <button
        type="button"
        aria-expanded={menu === 'lang'}
        aria-controls="lang-menu"
        aria-label={t('語言', 'Language')}
        onClick={() => setMenu(menu === 'lang' ? null : 'lang')}
      >
        {locale === 'en' ? <FlagUk className="lang-flag" /> : <FlagHk className="lang-flag" />}
        <span className="chevron"><UiIcon name="chevron-down" /></span>
      </button>
      {menu === 'lang' && (
        <div className="lang-panel" id="lang-menu" role="group" aria-label={t('語言', 'Language')}>
          <IconField icon="search">
            <input
              ref={langSearchRef}
              type="search"
              value={langQuery}
              placeholder={t('搜尋語言', 'Search languages')}
              aria-label={t('搜尋語言', 'Search languages')}
              onChange={(event) => setLangQuery(event.target.value)}
            />
          </IconField>
          {visibleLanguages.length > 0 ? (
            <ul className="lang-list">
              {visibleLanguages.map((item) => {
                const label = <span lang={item.lang} dir={item.dir}>{item.name}</span>
                const flag = languageFlag(item.flag)
                if (!item.to) {
                  return (
                    <li key={item.id}>
                      <span>{flag}{label}</span>
                    </li>
                  )
                }
                const current = item.id === 'en' ? locale === 'en' : locale !== 'en'
                return (
                  <li key={item.id}>
                    <Link to={item.to} aria-current={current ? 'page' : undefined} onClick={() => setMenu(null)}>
                      {flag}{label}
                    </Link>
                  </li>
                )
              })}
            </ul>
          ) : (
            <p className="lang-empty">{t('沒有相符的語言', 'No matching language')}</p>
          )}
        </div>
      )}
    </div>
  )
  const [menuPath, setMenuPath] = useState(location.pathname)
  if (menuPath !== location.pathname) {
    setMenuPath(location.pathname)
    setOpen(false)
    setMenu(null)
  }

  useEffect(() => {
    if (menu === 'lang') langSearchRef.current?.focus()
    else setLangQuery('')
  }, [menu])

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
