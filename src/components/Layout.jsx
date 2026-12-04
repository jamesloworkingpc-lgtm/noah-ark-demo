import { Outlet } from 'react-router-dom'
import { useLocale } from '../locale.jsx'
import Footer from './Footer.jsx'
import Header from './Header.jsx'

export default function Layout() {
  const { barePath, t } = useLocale()
  const kids = barePath.startsWith('/kids')

  return (
    <div className={kids ? 'kids-shell' : undefined}>
      <a className="skip-link" href="#main">{t('跳到主要內容', 'Skip to content')}</a>
      <Header kids={kids} />
      <main id="main">
        <Outlet />
      </main>
      <Footer kids={kids} />
    </div>
  )
}
