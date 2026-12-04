import { LocaleLink, useLocale } from '../locale.jsx'

export default function Footer({ kids }) {
  const { t } = useLocale()

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-grid">
          <div>
            <strong>{t('現代挪亞方舟', 'Modern Noah’s Ark')}</strong>
            <p>{t('為每個家庭與社區提供可落地的防災教育與應急工具。', 'Practical preparedness lessons and tools for households and neighbourhoods.')}</p>
            <p>{t('公開頁提供繁體中文與 English。', 'Public pages are in Traditional Chinese and English.')}</p>
          </div>
          <div className="footer-links">
            <LocaleLink to="/about">{t('認識我們', 'About')}</LocaleLink>
            <LocaleLink to="/learn">{t('課程', 'Courses')}</LocaleLink>
            <LocaleLink to="/courses">{t('工作坊', 'Workshops')}</LocaleLink>
            <LocaleLink to="/plan">{t('家庭計劃', 'Family plan')}</LocaleLink>
            <LocaleLink to="/bag">{t('逃生包', 'Go bag')}</LocaleLink>
            <LocaleLink to="/resources">{t('資源下載', 'Printables')}</LocaleLink>
            {kids && <LocaleLink to="/">{t('回到主站', 'Main site')}</LocaleLink>}
          </div>
          <div className="footer-links">
            <LocaleLink to="/contact">{t('聯絡我們', 'Contact')}</LocaleLink>
            <a href="mailto:hello@noahark.example">hello@noahark.example</a>
            <LocaleLink to="/organizations">{t('機構合作', 'Organisations')}</LocaleLink>
            <LocaleLink to="/care">{t('關懷模組（可選）', 'Care module (optional)')}</LocaleLink>
          </div>
        </div>
        <div className="footer-meta">
          {t(
            '內容供防災教育使用。請同時遵從當地政府與救援單位的指示。',
            'This material is for preparedness education. Follow local government and rescue services as well.',
          )}
        </div>
      </div>
    </footer>
  )
}
