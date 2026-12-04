import { useEffect, useMemo, useState } from 'react'
import PageBanner from '../components/PageBanner.jsx'
import SpeakButton from '../components/SpeakButton.jsx'
import UiIcon, { IconField } from '../components/UiIcon.jsx'
import { areasFor, defaultDuties, drillReminder, evacSummary, hazardsFor, homesFor, languagesFor } from '../data/plan.js'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import { useLocale } from '../locale.jsx'

const HAZARD_ICON = {
  quake: 'quake',
  typhoon: 'storm',
  flood: 'flood',
  landslide: 'landslide',
  fire: 'fire',
  outage: 'bolt',
  industrial: 'factory',
}

const INITIAL = {
  area: 'hk-urban',
  homeType: 'highrise',
  hazards: ['fire', 'outage', 'typhoon'],
  hasInfant: false,
  hasElder: false,
  hasDisability: false,
  hasPet: false,
  language: 'zh-Hant',
  familyName: '',
  contactFamily: '',
  contactNeighbor: '',
  contactRemote: '',
  meetingNear: '',
  meetingFar: '',
}

export default function Plan() {
  const { locale, t } = useLocale()
  const AREAS = areasFor(locale)
  const HOME_TYPES = homesFor(locale)
  const HAZARDS = hazardsFor(locale)
  const LANGUAGES = languagesFor(locale)
  const [form, setForm] = useLocalStorage('noah-ark-plan', INITIAL)
  const [step, setStep] = useState(form.generated ? 4 : 1)
  const areaId = AREAS.some((item) => item.id === form.area) ? form.area : 'hk-urban'
  const plan = areaId === form.area ? form : { ...form, area: areaId }

  useEffect(() => {
    if (form.area === areaId) return
    setForm((prev) => (prev.area === areaId ? prev : { ...prev, area: areaId }))
  }, [form.area, areaId, setForm])

  const area = AREAS.find((item) => item.id === plan.area)
  const home = HOME_TYPES.find((item) => item.id === plan.homeType)
  const language = LANGUAGES.find((item) => item.id === plan.language)
  const evac = useMemo(() => evacSummary(plan, locale), [plan, locale])
  const drills = useMemo(() => drillReminder(plan, locale), [plan, locale])
  const duties = useMemo(() => defaultDuties(plan, locale), [plan, locale])

  const update = (patch) => setForm((prev) => ({ ...prev, ...patch, generated: false }))

  const toggleHazard = (id) => {
    const current = form.hazards || []
    const next = current.includes(id) ? current.filter((item) => item !== id) : [...current, id]
    update({ hazards: next })
  }

  const generate = () => {
    setForm((prev) => ({ ...prev, generated: true }))
    setStep(4)
  }

  const speakText = t(
    `家庭防災計劃。地區：${area?.label || ''}。撤離摘要：${evac.join('')}集合點：附近 ${form.meetingNear || '待填'}，較遠處 ${form.meetingFar || '待填'}。`,
    `Family plan. Area: ${area?.label || ''}. Leaving: ${evac.join(' ')} Meeting points: near ${form.meetingNear || 'not filled'}, farther ${form.meetingFar || 'not filled'}.`,
  )

  return (
    <>
    <PageBanner
      kicker={t('家庭防災計劃工具', 'Family plan tool')}
      title={t('家庭應變計劃', 'Family response plan')}
      photo="/photos/activity-plan.jpg"
      alt={t('兩人一起書寫家庭計劃', 'Two adults writing a family plan')}
    >
      <p className="studio-lede">{t('把聯絡人、集合點和撤離摘要寫在同一頁。', 'Contacts, meeting points, and the exit summary go on one page.')}</p>
    </PageBanner>
    <div className="container page-hero">
      {step < 4 && (
        <ol className="steps no-print" aria-label={t('步驟', 'Steps')}>
          {[1, 2, 3].map((n) => (
            <li key={n} className={step === n ? 'current' : step > n ? 'done' : ''}>
              {n === 1 ? t('地區與住家', 'Area and home') : n === 2 ? t('常見災害', 'Hazards') : t('家人與聯絡', 'People and contacts')}
            </li>
          ))}
        </ol>
      )}

      {step === 1 && (
        <form className="stack" style={{ maxWidth: '40rem' }} onSubmit={(e) => { e.preventDefault(); setStep(2) }}>
          <div>
            <label htmlFor="area">{t('居住地區', 'Where you live')}</label>
            <IconField icon="pin">
              <select id="area" value={plan.area} onChange={(e) => update({ area: e.target.value, hazards: AREAS.find((a) => a.id === e.target.value)?.hazards?.length ? AREAS.find((a) => a.id === e.target.value).hazards : form.hazards })}>
                {AREAS.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
              </select>
            </IconField>
            {area && <p className="hint">{area.hint}</p>}
          </div>
          <div>
            <label htmlFor="homeType">{t('住家類型', 'Type of home')}</label>
            <IconField icon="house">
              <select id="homeType" value={form.homeType} onChange={(e) => update({ homeType: e.target.value })}>
                {HOME_TYPES.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
              </select>
            </IconField>
            {home && <p className="hint">{home.hint}</p>}
          </div>
          <div className="form-actions">
            <button className="btn btn-primary" type="submit">{t('下一步', 'Next')}<UiIcon name="chevron-right" /></button>
          </div>
        </form>
      )}

      {step === 2 && (
        <form className="stack" onSubmit={(e) => { e.preventDefault(); setStep(3) }}>
          <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
            <legend className="legend">{t('常見災害（可多選）', 'Hazards (choose any)')}</legend>
            <p className="hint">{t('我們已按地區預先勾選建議項目，你可再調整。', 'We pre-ticked hazards for the area. Change them if you need to.')}</p>
            <div className="choice-grid two">
              {HAZARDS.map((item) => (
                <label className="choice" key={item.id}>
                  <input
                    type="checkbox"
                    checked={form.hazards?.includes(item.id) || false}
                    onChange={() => toggleHazard(item.id)}
                  />
                  <UiIcon name={HAZARD_ICON[item.id]} />
                  <span>{item.label}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <div className="form-actions">
            <button className="btn btn-ghost" type="button" onClick={() => setStep(1)}><UiIcon name="chevron-left" />{t('上一步', 'Back')}</button>
            <button className="btn btn-primary" type="submit">{t('下一步', 'Next')}<UiIcon name="chevron-right" /></button>
          </div>
        </form>
      )}

      {step === 3 && (
        <form className="stack" style={{ maxWidth: '44rem' }} onSubmit={(e) => { e.preventDefault(); generate() }}>
          <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
            <legend className="legend">{t('家庭成員（可多選）', 'Household (choose any)')}</legend>
            <div className="choice-grid two">
              <label className="choice">
                <input type="checkbox" checked={!!form.hasInfant} onChange={(e) => update({ hasInfant: e.target.checked })} />
                <UiIcon name="baby" />
                <span>{t('嬰幼兒', 'Baby or toddler')}</span>
              </label>
              <label className="choice">
                <input type="checkbox" checked={!!form.hasElder} onChange={(e) => update({ hasElder: e.target.checked })} />
                <UiIcon name="elder" />
                <span>{t('長者', 'Older person')}</span>
              </label>
              <label className="choice">
                <input type="checkbox" checked={!!form.hasDisability} onChange={(e) => update({ hasDisability: e.target.checked })} />
                <UiIcon name="access" />
                <span>{t('殘障或行動／感官障礙', 'Disability, mobility, or senses')}</span>
              </label>
              <label className="choice">
                <input type="checkbox" checked={!!form.hasPet} onChange={(e) => update({ hasPet: e.target.checked })} />
                <UiIcon name="paw" />
                <span>{t('寵物', 'Pet')}</span>
              </label>
            </div>
          </fieldset>
          <div>
            <label htmlFor="language">{t('家庭常用語言', 'Language the household uses')}</label>
            <IconField icon="language">
              <select id="language" value={form.language} onChange={(e) => update({ language: e.target.value })}>
                {LANGUAGES.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
              </select>
            </IconField>
            <p className="hint">{t('這是印在計劃上、給救援人員看的家人用語，和頁首的介面語言分開。', 'This is printed on the plan for rescuers. It is separate from the language of this website.')}</p>
          </div>
          <div>
            <label htmlFor="familyName">{t('家庭或住戶名稱（可選）', 'Household name (optional)')}</label>
            <input id="familyName" type="text" value={form.familyName || ''} onChange={(e) => update({ familyName: e.target.value })} placeholder={t('例如：陳家', 'For example: the Chan household')} />
          </div>
          <div>
            <label htmlFor="contactFamily">{t('緊急聯絡：家人', 'Emergency contact: family')}</label>
            <input id="contactFamily" type="text" value={form.contactFamily || ''} onChange={(e) => update({ contactFamily: e.target.value })} placeholder={t('姓名與電話', 'Name and phone')} />
          </div>
          <div>
            <label htmlFor="contactNeighbor">{t('緊急聯絡：鄰居或附近親友', 'Emergency contact: neighbour or nearby relative')}</label>
            <input id="contactNeighbor" type="text" value={form.contactNeighbor || ''} onChange={(e) => update({ contactNeighbor: e.target.value })} placeholder={t('姓名與電話', 'Name and phone')} />
          </div>
          <div>
            <label htmlFor="contactRemote">{t('緊急聯絡：區外親友', 'Emergency contact: someone outside the district')}</label>
            <input id="contactRemote" type="text" value={form.contactRemote || ''} onChange={(e) => update({ contactRemote: e.target.value })} placeholder={t('姓名與電話', 'Name and phone')} />
          </div>
          <div>
            <label htmlFor="meetingNear">{t('附近集合點', 'Nearby meeting point')}</label>
            <input id="meetingNear" type="text" value={form.meetingNear || ''} onChange={(e) => update({ meetingNear: e.target.value })} placeholder={t('例如：地下大堂出口旁的公園入口', 'For example: the park entrance by the lobby')} />
          </div>
          <div>
            <label htmlFor="meetingFar">{t('較遠集合點', 'Farther meeting point')}</label>
            <input id="meetingFar" type="text" value={form.meetingFar || ''} onChange={(e) => update({ meetingFar: e.target.value })} placeholder={t('例如：區外親友家或社區中心', 'For example: a relative outside the district, or a community centre')} />
          </div>
          <div className="form-actions">
            <button className="btn btn-ghost" type="button" onClick={() => setStep(2)}><UiIcon name="chevron-left" />{t('上一步', 'Back')}</button>
            <button className="btn btn-primary" type="submit"><UiIcon name="clipboard" />{t('產生家庭計劃', 'Make the plan')}</button>
          </div>
        </form>
      )}

      {step === 4 && (
        <>
          <div className="toolbar no-print">
            <button type="button" className="btn btn-ghost" onClick={() => setStep(1)}><UiIcon name="pencil" />{t('修改答案', 'Edit answers')}</button>
            <button type="button" className="btn btn-primary" onClick={() => window.print()}><UiIcon name="print" />{t('列印／下載計劃', 'Print or save the plan')}</button>
            <SpeakButton text={speakText} />
          </div>
          <article className="print-sheet" style={{ marginTop: '1rem' }}>
            <h1>{t('家庭防災計劃', 'Family preparedness plan')}</h1>
            <p>{form.familyName ? t(`${form.familyName} 的一頁紙計劃`, `${form.familyName} — one-page plan`) : t('一頁紙家庭計劃', 'One-page family plan')} · {area?.label} · {home?.label}</p>
            <p>{t('常用語言：', 'Household language: ')}{language?.label}</p>

            <section>
              <h2>{t('緊急聯絡樹', 'Who to call')}</h2>
              <p>{t('家人：', 'Family: ')}{form.contactFamily || t('（待填）', '(not filled)')}</p>
              <p>{t('鄰居或附近親友：', 'Neighbour or nearby relative: ')}{form.contactNeighbor || t('（待填）', '(not filled)')}</p>
              <p>{t('區外親友：', 'Someone outside the district: ')}{form.contactRemote || t('（待填）', '(not filled)')}</p>
              <p>{t('當地緊急服務：請撥打你所在地區的官方熱線，並依從現場指揮。', 'Local emergency service: call the official number where you are, and follow people in charge on the scene.')}</p>
            </section>

            <section>
              <h2>{t('撤離路線摘要', 'How you leave')}</h2>
              {evac.map((line) => <p key={line}>{line}</p>)}
            </section>

            <section>
              <h2>{t('集合點', 'Meeting points')}</h2>
              <p>{t('附近：', 'Nearby: ')}{form.meetingNear || t('請補上住家附近一個容易辨認、較空曠的地點。', 'Add an open place near home that is easy to recognise.')}</p>
              <p>{t('較遠處：', 'Farther: ')}{form.meetingFar || t('請補上一個離開本區後仍能會合的地點，例如親友家或社區中心。', 'Add a place you can still meet after leaving the district.')}</p>
            </section>

            <section>
              <h2>{t('物資責任分工', 'Who packs what')}</h2>
              <ul>
                {duties.map((item) => (
                  <li key={item.role}><strong>{item.role}{t('：', ': ')}</strong>{item.detail} {t('負責人：', 'Name: ')}______________</li>
                ))}
              </ul>
              <p>{t('完整打包清單可到「逃生包」工具按家庭情況產生。', 'The full packing list is in the go-bag tool.')}</p>
            </section>

            <section>
              <h2>{t('演練提醒', 'Practice reminders')}</h2>
              <ul>{drills.map((item) => <li key={item}>{item}</li>)}</ul>
            </section>

            <p className="disclaimer">
              {t('本計劃僅供教育用途，請同時遵從當地政府與救援單位指示。本站不取代官方預警或現場指揮。', 'This plan is for education. Follow local government and rescue services. The site does not replace official warnings or incident command.')}
            </p>
          </article>
        </>
      )}
    </div>
    </>
  )
}
