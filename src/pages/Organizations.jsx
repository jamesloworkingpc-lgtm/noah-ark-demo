import PageBanner from '../components/PageBanner.jsx'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import UiIcon, { IconField } from '../components/UiIcon.jsx'
import { LocaleLink, useLocale } from '../locale.jsx'

export default function Organizations() {
  const { t } = useLocale()
  const [sent, setSent] = useLocalStorage('noah-ark-org-contact', { done: false, org: '' })

  const onSubmit = (event) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    setSent({ done: true, org: String(data.get('org') || '').trim() })
  }

  return (
    <>
    <PageBanner
      kicker={t('機構合作', 'Organisations')}
      title={t('讓學校、職場與社區一起準備', 'Schools, workplaces, and neighbourhoods')}
      photo="/photos/activity-meet.jpg"
      alt={t('機構代表在會議中討論課程', 'Organisation staff discussing a course')}
    >
      <p className="studio-lede">{t('學校、職場與社區團體可安排一日課程、工作坊、家庭應變計劃和逃生包清單。留下資料，我們會與你聯絡。', 'Schools, workplaces, and community groups can arrange a one-day course, a workshop, a family plan, and a go-bag list. Leave your details and we will contact you.')}</p>
    </PageBanner>
    <div className="container page-hero">
      <div className="card-grid three">
        <article className="card">
          <h2>{t('一日課程', 'One-day courses')}</h2>
          <p>{t('地震、颱風、火災與工業事故四門，可在課室或員工活動中使用。', 'Four one-day courses on earthquake, typhoon, fire, and industrial incidents, for a classroom or a staff session.')}</p>
        </article>
        <article className="card">
          <h2>{t('住戶應變計劃', 'Household response plans')}</h2>
          <p>{t('參加者各自完成一頁家庭計劃和逃生包清單，並可列印存檔。', 'Each participant completes a one-page family plan and a go-bag list, and can print both.')}</p>
        </article>
        <article className="card">
          <h2>{t('課堂安排', 'Scheduling')}</h2>
          <p>{t('可按機構的日期安排社區防災工坊或野外求生體驗。', 'A community workshop or a wilderness field day can be set to the organisation’s dates.')}</p>
        </article>
      </div>

      <div className="signup" style={{ marginTop: '2rem' }}>
        <h2>{t('聯絡我們', 'Contact')}</h2>
        {sent.done ? (
          <p className="notice-ok" role="status">
            {t(
              `我們已收到${sent.org ? `「${sent.org}」的` : ''}查詢。`,
              `We have received${sent.org ? ` ${sent.org}’s` : ''} enquiry.`,
            )}
          </p>
        ) : (
          <form className="stack" onSubmit={onSubmit} style={{ maxWidth: '36rem' }}>
            <div>
              <label htmlFor="org">{t('機構名稱', 'Organisation name')}</label>
              <input id="org" name="org" type="text" required />
            </div>
            <div>
              <label htmlFor="orgType">{t('機構類型', 'Type')}</label>
              <IconField icon="building">
              <select id="orgType" name="orgType" required>
                <option value="school">{t('學校', 'School')}</option>
                <option value="work">{t('職場／企業', 'Workplace')}</option>
                <option value="faith">{t('教會或信仰團體', 'Faith group')}</option>
                <option value="ngo">{t('非政府組織或社區團體', 'NGO or community group')}</option>
                <option value="other">{t('其他', 'Other')}</option>
              </select>
              </IconField>
            </div>
            <div>
              <label htmlFor="contact">{t('聯絡人電郵', 'Contact email')}</label>
              <input id="contact" name="contact" type="email" required />
            </div>
            <div>
              <label htmlFor="message">{t('想了解的內容', 'What you want to know')}</label>
              <textarea id="message" name="message" required placeholder={t('例如：為員工安排一日課程，或查詢工坊日期。', 'For example: a one-day course for staff, or workshop dates.')} />
            </div>
            <button className="btn btn-secondary" type="submit"><UiIcon name="send" />{t('提交查詢', 'Submit enquiry')}</button>
          </form>
        )}
      </div>

      <p className="hint" style={{ marginTop: '1.5rem' }}>
        {t(
          '信仰團體可選擇啟用「社區關懷模組」，預設為關閉，一般訪客不會在主要導覽看到相關內容。',
          'A faith group can choose the care module. It is off by default, and ordinary visitors do not see it in the main menu.',
        )}
        {t('詳情見 ', 'Details are in ')}
        <LocaleLink to="/care">{t('社區關懷', 'neighbourhood care')}</LocaleLink>
        {t('。', '.')}
      </p>
    </div>
    </>
  )
}
