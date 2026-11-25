import { Link } from 'react-router-dom'
import { useLocalStorage } from '../hooks/useLocalStorage.js'

const INITIAL = {
  planName: '我家的共享計劃',
  members: '媽媽, 爸爸, 阿樂',
  water: '',
  medicine: '',
  ids: '',
  pets: '',
  nextDrill: '',
}

export default function Family() {
  const [form, setForm] = useLocalStorage('noah-ark-family', INITIAL)
  const update = (patch) => setForm((prev) => ({ ...prev, ...patch }))

  return (
    <div className="container page-hero">
      <p className="eyebrow">家庭團隊</p>
      <h1>把準備工作分開來做</h1>
      <p className="lede">此為簡化版 v1：一份共享計劃、四項分工，以及一個季節性演練提醒。資料只保存在本機瀏覽器，不會同步到其他裝置。</p>

      <form className="stack" style={{ maxWidth: '42rem' }} onSubmit={(e) => e.preventDefault()}>
        <div>
          <label htmlFor="planName">共享計劃名稱</label>
          <input id="planName" type="text" value={form.planName} onChange={(e) => update({ planName: e.target.value })} />
        </div>
        <div>
          <label htmlFor="members">參與成員（用逗號分隔）</label>
          <input id="members" type="text" value={form.members} onChange={(e) => update({ members: e.target.value })} />
        </div>
        <h2>責任分工</h2>
        <div className="assign-row">
          <label htmlFor="water">食水與食物</label>
          <input id="water" type="text" value={form.water} onChange={(e) => update({ water: e.target.value })} placeholder="負責人姓名" />
        </div>
        <div className="assign-row">
          <label htmlFor="medicine">藥物與急救</label>
          <input id="medicine" type="text" value={form.medicine} onChange={(e) => update({ medicine: e.target.value })} placeholder="負責人姓名" />
        </div>
        <div className="assign-row">
          <label htmlFor="ids">證件副本</label>
          <input id="ids" type="text" value={form.ids} onChange={(e) => update({ ids: e.target.value })} placeholder="負責人姓名" />
        </div>
        <div className="assign-row">
          <label htmlFor="pets">寵物</label>
          <input id="pets" type="text" value={form.pets} onChange={(e) => update({ pets: e.target.value })} placeholder="負責人姓名，或填「不適用」" />
        </div>
        <div>
          <label htmlFor="nextDrill">下次演練日期</label>
          <input id="nextDrill" type="date" value={form.nextDrill} onChange={(e) => update({ nextDrill: e.target.value })} />
          <p className="hint">建議：風季前（約四月）、入秋，以及新年後各檢視一次物資與路線。</p>
        </div>
      </form>

      <article className="print-sheet" style={{ marginTop: '1.6rem' }}>
        <h2>{form.planName || '共享計劃'}</h2>
        <p>成員：{form.members || '（待填）'}</p>
        <ul>
          <li>食水與食物：{form.water || '尚未指派'}</li>
          <li>藥物與急救：{form.medicine || '尚未指派'}</li>
          <li>證件副本：{form.ids || '尚未指派'}</li>
          <li>寵物：{form.pets || '尚未指派'}</li>
        </ul>
        <p>下次演練：{form.nextDrill || '尚未訂日期'}</p>
        <p className="disclaimer">本計劃僅供教育用途，請同時遵從當地政府與救援單位指示。本站不取代官方預警或現場指揮。</p>
        <div className="toolbar no-print">
          <button type="button" className="btn btn-primary" onClick={() => window.print()}>列印分工表</button>
          <Link className="btn btn-ghost" to="/plan">前往完整家庭計劃</Link>
        </div>
      </article>
    </div>
  )
}
