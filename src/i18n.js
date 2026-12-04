export function bi(zh, en) {
  return { 'zh-Hant': zh, en }
}

export function s(value, locale = 'zh-Hant') {
  if (value && typeof value === 'object' && ('en' in value || 'zh-Hant' in value)) {
    return value[locale] ?? value['zh-Hant'] ?? ''
  }
  return value ?? ''
}

export function stripLocale(pathname = '/') {
  if (pathname === '/en') return '/'
  if (pathname.startsWith('/en/')) return pathname.slice(3) || '/'
  return pathname || '/'
}

export function localizePath(locale, to = '/') {
  const raw = String(to)
  if (/^(https?:|mailto:)/.test(raw)) return raw
  const hashIndex = raw.indexOf('#')
  const hash = hashIndex >= 0 ? raw.slice(hashIndex) : ''
  const beforeHash = hashIndex >= 0 ? raw.slice(0, hashIndex) : raw
  const queryIndex = beforeHash.indexOf('?')
  const search = queryIndex >= 0 ? beforeHash.slice(queryIndex) : ''
  const pathname = queryIndex >= 0 ? beforeHash.slice(0, queryIndex) : beforeHash
  const absolute = pathname.startsWith('/') ? pathname : `/${pathname}`
  const bare = stripLocale(absolute)
  const prefix = locale === 'en' ? '/en' : ''
  const next = `${prefix}${bare === '/' ? '' : bare}` || '/'
  return `${next}${search}${hash}`
}
