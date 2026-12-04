import { createContext, useContext, useEffect } from 'react'
import { Link, NavLink, Navigate, useLocation } from 'react-router-dom'
import { localizePath, stripLocale } from './i18n.js'

const LocaleContext = createContext(null)

export function LocaleProvider({ children }) {
  const location = useLocation()
  const locale = location.pathname === '/en' || location.pathname.startsWith('/en/') ? 'en' : 'zh-Hant'

  useEffect(() => {
    document.documentElement.lang = locale === 'en' ? 'en' : 'zh-Hant'
    document.documentElement.dataset.locale = locale === 'en' ? 'en' : 'zh-Hant'
    document.title = locale === 'en' ? 'Modern Noah’s Ark' : '現代挪亞方舟'
    localStorage.setItem('noah-ark-locale', locale)
  }, [locale])

  const localize = (to) => localizePath(locale, to)
  const barePath = stripLocale(location.pathname)

  const t = (zh, en) => (locale === 'en' ? en : zh)

  return (
    <LocaleContext.Provider value={{ locale, localize, barePath, t }}>
      {children}
    </LocaleContext.Provider>
  )
}

export function useLocale() {
  const value = useContext(LocaleContext)
  if (!value) throw new Error('useLocale must be used within LocaleProvider')
  return value
}

export function LocaleLink({ to, ...rest }) {
  const { localize } = useLocale()
  return <Link to={localize(to)} {...rest} />
}

export function LocaleNavLink({ to, end, ...rest }) {
  const { localize } = useLocale()
  return <NavLink to={localize(to)} end={end ?? to === '/'} {...rest} />
}

export function LocaleNavigate({ to, ...rest }) {
  const { localize } = useLocale()
  return <Navigate to={localize(to)} {...rest} />
}
