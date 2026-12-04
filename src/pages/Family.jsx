import PageBanner from '../components/PageBanner.jsx'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import UiIcon from '../components/UiIcon.jsx'
import { LocaleLink, useLocale } from '../locale.jsx'

const INITIAL = {
  planName: '',
  members: '',
  water: '',
  medicine: '',
  ids: '',
  pets: '',
  nextDrill: '',
}

export default function Family() {
  const { t } = useLocale()
  const [form, setForm] = useLocalStorage('noah-ark-family', INITIAL)
  const update = (patch) => setForm((prev) => ({ ...prev, ...patch }))
  const blank = t('（待填）', '(not filled)')
  const unassigned = t('尚未指派', 'Not assigned')

  return (
    <>
    <PageBanner
      kicker={t('家庭團隊', 'Household team')}
      title={t('住戶分工', 'Household tasks')}
      photo="/photos/banner-family.jpg"
      alt={t('兩位成年人一起分配住戶工作', 'Two adults dividing household tasks')}
    >
      <p className="studio-lede">{t('一份共享計劃、四項分工，以及下一次演練日期。', 'One shared plan, four tasks, and the date of the next practice.')}</p>
    </PageBanner>
    <div className="container page-hero">
      <form className="stack" style={{ maxWidth: '42rem' }} onSubmit={(e) => e.preventDefault()}>
        <div>
          <label className="with-icon" htmlFor="planName"><UiIcon name="clipboard" />{t('共享計劃名稱', 'Name of the shared plan')}</label>
          <input id="planName" type="text" value={form.planName} onChange={(e) => update({ planName: e.target.value })} placeholder={t('我家的共享計劃', 'Our household plan')} />
        </div>
        <div>
          <label className="with-icon" htmlFor="members"><UiIcon name="people" />{t('參與成員（用逗號分隔）', 'People taking part (separate with commas)')}</label>
          <input id="members" type="text" value={form.members} onChange={(e) => update({ members: e.target.value })} />
        </div>
        <h2 className="with-icon"><UiIcon name="people" />{t('責任分工', 'Who does what')}</h2>
        <div className="assign-row">
          <label className="with-icon" htmlFor="water"><UiIcon name="drop" />{t('食水與食物', 'Water and food')}</label>
          <input id="water" type="text" value={form.water} onChange={(e) => update({ water: e.target.value })} placeholder={t('負責人姓名', 'Name')} />
        </div>
        <div className="assign-row">
          <label className="with-icon" htmlFor="medicine"><UiIcon name="cross" />{t('藥物與急救', 'Medicine and aid')}</label>
          <input id="medicine" type="text" value={form.medicine} onChange={(e) => update({ medicine: e.target.value })} placeholder={t('負責人姓名', 'Name')} />
        </div>
        <div className="assign-row">
          <label className="with-icon" htmlFor="ids"><UiIcon name="doc" />{t('證件副本', 'Document copies')}</label>
          <input id="ids" type="text" value={form.ids} onChange={(e) => update({ ids: e.target.value })} placeholder={t('負責人姓名', 'Name')} />
        </div>
        <div className="assign-row">
          <label className="with-icon" htmlFor="pets"><UiIcon name="paw" />{t('寵物', 'Pet')}</label>
          <input id="pets" type="text" value={form.pets} onChange={(e) => update({ pets: e.target.value })} placeholder={t('負責人姓名，或填「不適用」', 'Name, or “not applicable”')} />
        </div>
        <div>
          <label className="with-icon" htmlFor="nextDrill"><UiIcon name="calendar" />{t('下次演練日期', 'Next practice date')}</label>
          <input id="nextDrill" type="date" value={form.nextDrill} onChange={(e) => update({ nextDrill: e.target.value })} />
          <p className="hint">{t('建議：風季前（約四月）、入秋，以及新年後各檢視一次物資與路線。', 'Check supplies and the route before the wind season (around April), in autumn, and after the new year.')}</p>
        </div>
      </form>

      <article className="print-sheet" style={{ marginTop: '1.6rem' }}>
        <h2 className="with-icon"><UiIcon name="clipboard" />{form.planName || t('共享計劃', 'Shared plan')}</h2>
        <p className="with-icon"><UiIcon name="people" />{t('成員：', 'People: ')}{form.members || blank}</p>
        <ul className="icon-list">
          <li><UiIcon name="drop" /><span>{t('食水與食物：', 'Water and food: ')}{form.water || unassigned}</span></li>
          <li><UiIcon name="cross" /><span>{t('藥物與急救：', 'Medicine and aid: ')}{form.medicine || unassigned}</span></li>
          <li><UiIcon name="doc" /><span>{t('證件副本：', 'Document copies: ')}{form.ids || unassigned}</span></li>
          <li><UiIcon name="paw" /><span>{t('寵物：', 'Pet: ')}{form.pets || unassigned}</span></li>
        </ul>
        <p className="with-icon"><UiIcon name="calendar" />{t('下次演練：', 'Next practice: ')}{form.nextDrill || t('尚未訂日期', 'No date yet')}</p>
        <p className="disclaimer">{t('本計劃僅供教育用途，請同時遵從當地政府與救援單位指示。本站不取代官方預警或現場指揮。', 'This plan is for education. Follow local government and rescue services. The site does not replace official warnings or incident command.')}</p>
        <div className="toolbar no-print">
          <button type="button" className="btn btn-primary" onClick={() => window.print()}><UiIcon name="print" />{t('列印分工表', 'Print the task list')}</button>
          <LocaleLink className="btn btn-ghost" to="/plan"><UiIcon name="clipboard" />{t('前往完整家庭計劃', 'Open the full family plan')}</LocaleLink>
        </div>
      </article>
    </div>
    </>
  )
}
