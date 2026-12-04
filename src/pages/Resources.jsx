import PageBanner from '../components/PageBanner.jsx'
import { resourcesFor } from '../data/resources.js'
import UiIcon from '../components/UiIcon.jsx'
import { LocaleLink, useLocale } from '../locale.jsx'

export default function Resources() {
  const { locale, t } = useLocale()
  return (
    <>
    <PageBanner
      kicker={t('資源下載', 'Printables')}
      title={t('列印教材', 'Printable sheets')}
      photo="/photos/banner-resources.jpg"
      alt={t('教材放在桌上', 'Printed sheets on a desk')}
    >
      <p className="studio-lede">{t('以下教材供住戶列印使用，並請同時遵從當地官方指示。', 'These sheets are for a household to print. Follow local official instructions as well.')}</p>
    </PageBanner>
    <div className="container page-hero">
      <div className="card-grid two">
        {resourcesFor(locale).map((item) => (
          <LocaleLink className="resource-card" key={item.id} to={`/resources/${item.id}`}>
            <h2>{item.title}</h2>
            <p className="muted">{item.summary}</p>
            <span className="badge"><UiIcon name="print" />{t('開啟可列印頁', 'Open the printable page')}</span>
          </LocaleLink>
        ))}
      </div>
    </div>
    </>
  )
}
