import PageBanner from '../components/PageBanner.jsx'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import UiIcon from '../components/UiIcon.jsx'
import { LocaleLink, useLocale } from '../locale.jsx'

export default function Contact() {
  const { t } = useLocale()
  const [sent, setSent] = useLocalStorage('noah-ark-contact', { done: false, name: '' })

  const onSubmit = (event) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    setSent({ done: true, name: String(data.get('name') || '').trim() })
  }

  return (
    <>
    <PageBanner
      kicker={t('聯絡我們', 'Contact')}
      title={t('工作日內回覆', 'A reply within a working day')}
      photo="/photos/banner-contact.jpg"
      alt={t('同事在桌前回覆查詢', 'A colleague replying to an enquiry')}
    >
      <p className="studio-lede">
        {t('個人查詢請用下面的表單，或寫信到 ', 'For a personal enquiry, use the form, or write to ')}
        <a href="mailto:hello@noahark.example">hello@noahark.example</a>
        {t('。學校與職場請用', '. Schools and workplaces should use the ')}
        <LocaleLink to="/organizations">{t('機構合作', 'organisations')}</LocaleLink>
        {t('頁。', ' page.')}
      </p>
    </PageBanner>
    <div className="container page-hero">
      {sent.done ? (
        <p className="notice-ok" role="status">
          {t(
            `我們已收到${sent.name ? ` ${sent.name} 的` : ''}查詢。`,
            `We have received${sent.name ? ` ${sent.name}’s` : ''} enquiry.`,
          )}
        </p>
      ) : (
        <form className="stack" onSubmit={onSubmit} style={{ maxWidth: '36rem' }}>
          <div>
            <label htmlFor="contact-name">{t('姓名', 'Name')}</label>
            <input id="contact-name" name="name" type="text" autoComplete="name" required />
          </div>
          <div>
            <label htmlFor="contact-email">{t('電郵', 'Email')}</label>
            <input id="contact-email" name="email" type="email" autoComplete="email" required />
          </div>
          <div>
            <label htmlFor="contact-message">{t('訊息', 'Message')}</label>
            <textarea id="contact-message" name="message" required />
          </div>
          <button className="btn btn-primary" type="submit"><UiIcon name="send" />{t('送出', 'Send')}</button>
        </form>
      )}
    </div>
    </>
  )
}
