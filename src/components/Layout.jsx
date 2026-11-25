import { Outlet, useLocation } from 'react-router-dom'
import Footer from './Footer.jsx'
import Header from './Header.jsx'

export default function Layout() {
  const { pathname } = useLocation()
  const kids = pathname.startsWith('/kids')

  return (
    <div className={kids ? 'kids-shell' : undefined}>
      <a className="skip-link" href="#main">跳到主要內容</a>
      <Header kids={kids} />
      <main id="main">
        <Outlet />
      </main>
      <Footer kids={kids} />
    </div>
  )
}
