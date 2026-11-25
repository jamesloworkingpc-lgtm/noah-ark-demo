import { useMemo, useState } from 'react'
import SpeakButton from '../components/SpeakButton.jsx'
import { AREAS, HAZARDS, HOME_TYPES, LANGUAGES, defaultDuties, drillReminder, evacSummary } from '../data/plan.js'
import { useLocalStorage } from '../hooks/useLocalStorage.js'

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
  const [form, setForm] = useLocalStorage('noah-ark-plan', INITIAL)
  const [step, setStep] = useState(form.generated ? 4 : 1)

  const area = AREAS.find((item) => item.id === form.area)
  const home = HOME_TYPES.find((item) => item.id === form.homeType)
  const language = LANGUAGES.find((item) => item.id === form.language)
  const evac = useMemo(() => evacSummary(form), [form])
  const drills = useMemo(() => drillReminder(form), [form])
  const duties = useMemo(() => defaultDuties(form), [form])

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

  const speakText = `家庭防災計劃。地區：${area?.label || ''}。撤離摘要：${evac.join('')}集合點：附近 ${form.meetingNear || '待填'}，較遠處 ${form.meetingFar || '待填'}。`

  return (
    <div className="container page-hero">
      <p className="eyebrow">家庭防災計劃工具</p>
      <h1>產生一頁紙的家庭計劃</h1>
      <p className="lede">無需登入。你的答案會保存在這個瀏覽器，重新整理也不會消失。</p>

      {step < 4 && (
        <ol className="steps no-print" aria-label="步驟">
          {[1, 2, 3].map((n) => (
            <li key={n} className={step === n ? 'current' : step > n ? 'done' : ''}>
              {n === 1 ? '地區與住家' : n === 2 ? '常見災害' : '家人與聯絡'}
            </li>
          ))}
        </ol>
      )}

      {step === 1 && (
        <form className="stack" style={{ maxWidth: '40rem' }} onSubmit={(e) => { e.preventDefault(); setStep(2) }}>
          <div>
            <label htmlFor="area">居住地區</label>
            <select id="area" value={form.area} onChange={(e) => update({ area: e.target.value, hazards: AREAS.find((a) => a.id === e.target.value)?.hazards?.length ? AREAS.find((a) => a.id === e.target.value).hazards : form.hazards })}>
              {AREAS.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
            </select>
            {area && <p className="hint">{area.hint}</p>}
          </div>
          <div>
            <label htmlFor="homeType">住家類型</label>
            <select id="homeType" value={form.homeType} onChange={(e) => update({ homeType: e.target.value })}>
              {HOME_TYPES.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
            </select>
            {home && <p className="hint">{home.hint}</p>}
          </div>
          <div className="form-actions">
            <button className="btn btn-primary" type="submit">下一步</button>
          </div>
        </form>
      )}

      {step === 2 && (
        <form className="stack" onSubmit={(e) => { e.preventDefault(); setStep(3) }}>
          <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
            <legend className="legend">常見災害（可多選）</legend>
            <p className="hint">我們已按地區預先勾選建議項目，你可再調整。</p>
            <div className="choice-grid two">
              {HAZARDS.map((item) => (
                <label className="choice" key={item.id}>
                  <input
                    type="checkbox"
                    checked={form.hazards?.includes(item.id) || false}
                    onChange={() => toggleHazard(item.id)}
                  />
                  <span>{item.label}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <div className="form-actions">
            <button className="btn btn-ghost" type="button" onClick={() => setStep(1)}>上一步</button>
            <button className="btn btn-primary" type="submit">下一步</button>
          </div>
        </form>
      )}

      {step === 3 && (
        <form className="stack" style={{ maxWidth: '44rem' }} onSubmit={(e) => { e.preventDefault(); generate() }}>
          <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
            <legend className="legend">家庭成員（可多選）</legend>
            <div className="choice-grid two">
              <label className="choice">
                <input type="checkbox" checked={!!form.hasInfant} onChange={(e) => update({ hasInfant: e.target.checked })} />
                <span>嬰幼兒</span>
              </label>
              <label className="choice">
                <input type="checkbox" checked={!!form.hasElder} onChange={(e) => update({ hasElder: e.target.checked })} />
                <span>長者</span>
              </label>
              <label className="choice">
                <input type="checkbox" checked={!!form.hasDisability} onChange={(e) => update({ hasDisability: e.target.checked })} />
                <span>殘障或行動／感官障礙</span>
              </label>
              <label className="choice">
                <input type="checkbox" checked={!!form.hasPet} onChange={(e) => update({ hasPet: e.target.checked })} />
                <span>寵物</span>
              </label>
            </div>
          </fieldset>
          <div>
            <label htmlFor="language">家庭常用語言</label>
            <select id="language" value={form.language} onChange={(e) => update({ language: e.target.value })}>
              {LANGUAGES.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
            </select>
            <p className="hint">此示範網站的介面為繁體中文；計劃上會註明你們的常用語言，方便向救援人員說明。</p>
          </div>
          <div>
            <label htmlFor="familyName">家庭或住戶名稱（可選）</label>
            <input id="familyName" type="text" value={form.familyName || ''} onChange={(e) => update({ familyName: e.target.value })} placeholder="例如：陳家" />
          </div>
          <div>
            <label htmlFor="contactFamily">緊急聯絡：家人</label>
            <input id="contactFamily" type="text" value={form.contactFamily || ''} onChange={(e) => update({ contactFamily: e.target.value })} placeholder="姓名與電話" />
          </div>
          <div>
            <label htmlFor="contactNeighbor">緊急聯絡：鄰居或附近親友</label>
            <input id="contactNeighbor" type="text" value={form.contactNeighbor || ''} onChange={(e) => update({ contactNeighbor: e.target.value })} placeholder="姓名與電話" />
          </div>
          <div>
            <label htmlFor="contactRemote">緊急聯絡：區外親友</label>
            <input id="contactRemote" type="text" value={form.contactRemote || ''} onChange={(e) => update({ contactRemote: e.target.value })} placeholder="姓名與電話" />
          </div>
          <div>
            <label htmlFor="meetingNear">附近集合點</label>
            <input id="meetingNear" type="text" value={form.meetingNear || ''} onChange={(e) => update({ meetingNear: e.target.value })} placeholder="例如：地下大堂出口旁的公園入口" />
          </div>
          <div>
            <label htmlFor="meetingFar">較遠集合點</label>
            <input id="meetingFar" type="text" value={form.meetingFar || ''} onChange={(e) => update({ meetingFar: e.target.value })} placeholder="例如：區外親友家或社區中心" />
          </div>
          <div className="form-actions">
            <button className="btn btn-ghost" type="button" onClick={() => setStep(2)}>上一步</button>
            <button className="btn btn-primary" type="submit">產生家庭計劃</button>
          </div>
        </form>
      )}

      {step === 4 && (
        <>
          <div className="toolbar no-print">
            <button type="button" className="btn btn-ghost" onClick={() => setStep(1)}>修改答案</button>
            <button type="button" className="btn btn-primary" onClick={() => window.print()}>列印／下載計劃</button>
            <SpeakButton text={speakText} />
          </div>
          <article className="print-sheet" style={{ marginTop: '1rem' }}>
            <h1>家庭防災計劃</h1>
            <p>{form.familyName ? `${form.familyName} 的一頁紙計劃` : '一頁紙家庭計劃'} · {area?.label} · {home?.label}</p>
            <p>常用語言：{language?.label}</p>

            <section>
              <h2>緊急聯絡樹</h2>
              <p>家人：{form.contactFamily || '（待填）'}</p>
              <p>鄰居或附近親友：{form.contactNeighbor || '（待填）'}</p>
              <p>區外親友：{form.contactRemote || '（待填）'}</p>
              <p>當地緊急服務：請撥打你所在地區的官方熱線，並依從現場指揮。</p>
            </section>

            <section>
              <h2>撤離路線摘要</h2>
              {evac.map((line) => <p key={line}>{line}</p>)}
            </section>

            <section>
              <h2>集合點</h2>
              <p>附近：{form.meetingNear || '請補上住家附近一個容易辨認、較空曠的地點。'}</p>
              <p>較遠處：{form.meetingFar || '請補上一個離開本區後仍能會合的地點，例如親友家或社區中心。'}</p>
            </section>

            <section>
              <h2>物資責任分工</h2>
              <ul>
                {duties.map((item) => (
                  <li key={item.role}><strong>{item.role}：</strong>{item.detail}負責人：______________</li>
                ))}
              </ul>
              <p>完整打包清單可到「逃生包」工具按家庭情況產生。</p>
            </section>

            <section>
              <h2>演練提醒</h2>
              <ul>{drills.map((item) => <li key={item}>{item}</li>)}</ul>
            </section>

            <p className="disclaimer">
              本計劃僅供教育用途，請同時遵從當地政府與救援單位指示。本站不取代官方預警或現場指揮。
            </p>
          </article>
        </>
      )}
    </div>
  )
}
