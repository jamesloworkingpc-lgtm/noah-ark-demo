import UiIcon from '../components/UiIcon.jsx'
import { LocaleLink, useLocale } from '../locale.jsx'

export default function NotFound() {
  const { t } = useLocale()
  return (
    <div className="container page-hero">
      <h1>{t('找不到這個頁面', 'This page is not here')}</h1>
      <p className="lede">{t('也許連結已更改。你可以回到首頁，或直接使用家庭計劃與逃生包工具。', 'The link may have changed. Go home, or open the family plan and the go bag.')}</p>
      <div className="hero-actions">
        <LocaleLink className="btn btn-primary" to="/"><UiIcon name="home" />{t('回到首頁', 'Home')}</LocaleLink>
        <LocaleLink className="btn btn-ghost" to="/plan"><UiIcon name="clipboard" />{t('家庭計劃', 'Family plan')}</LocaleLink>
        <LocaleLink className="btn btn-ghost" to="/bag"><UiIcon name="bag" />{t('逃生包', 'Go bag')}</LocaleLink>
      </div>
    </div>
  )
}
