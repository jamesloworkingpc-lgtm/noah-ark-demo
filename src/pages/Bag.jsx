import { useMemo } from 'react'
import SpeakButton from '../components/SpeakButton.jsx'
import { REGIONS, buildBagList } from '../data/bag.js'
import { useLocalStorage } from '../hooks/useLocalStorage.js'

const INITIAL = {
  regionId: 'hk',
  people: 3,
  infant: false,
  elder: false,
  diet: 'none',
  pet: false,
  checked: {},
}

export default function Bag() {
  const [form, setForm] = useLocalStorage('noah-ark-bag', INITIAL)
  const result = useMemo(() => buildBagList(form), [form])
  const { region, items } = result

  const update = (patch) => setForm((prev) => ({ ...prev, ...patch }))

  const toggleItem = (id) => {
    setForm((prev) => ({
      ...prev,
      checked: { ...prev.checked, [id]: !prev.checked?.[id] },
    }))
  }

  const categories = [...new Set(items.map((item) => item.category))]
  const packed = items.filter((item) => form.checked?.[item.id]).length
  const speakText = `個人化逃生包。地區：${region.name}。清單共 ${items.length} 項，已勾選 ${packed} 項。`

  return (
    <div className="container page-hero">
      <p className="eyebrow">個人化逃生包</p>
      <h1>按你家情況產生物資清單</h1>
      <p className="lede">這是可列印的打包清單，不是商店。條件改變時，清單會即時更新；勾選紀錄保存在這個瀏覽器。</p>

      <div className="split tools">
        <form className="card sticky-panel no-print" onSubmit={(e) => e.preventDefault()}>
          <h2>你的條件</h2>
          <div className="stack">
            <div>
              <label htmlFor="region">國家或地區</label>
              <select id="region" value={form.regionId} onChange={(e) => update({ regionId: e.target.value })}>
                {REGIONS.map((item) => (
                  <option key={item.id} value={item.id}>{item.flag} {item.name}</option>
                ))}
              </select>
              <p className="hint">{region.flag} {region.name}：{region.note}</p>
            </div>
            <div>
              <label htmlFor="people">家庭人數（計算食水與食物）</label>
              <select id="people" value={form.people} onChange={(e) => update({ people: Number(e.target.value) })}>
                {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => <option key={n} value={n}>{n} 人</option>)}
              </select>
            </div>
            <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
              <legend className="legend">需要特別準備的家人</legend>
              <div className="choice-grid">
                <label className="choice">
                  <input type="checkbox" checked={!!form.infant} onChange={(e) => update({ infant: e.target.checked })} />
                  <span>嬰幼兒</span>
                </label>
                <label className="choice">
                  <input type="checkbox" checked={!!form.elder} onChange={(e) => update({ elder: e.target.checked })} />
                  <span>長者（處方藥與大字藥單）</span>
                </label>
                <label className="choice">
                  <input type="checkbox" checked={!!form.pet} onChange={(e) => update({ pet: e.target.checked })} />
                  <span>寵物</span>
                </label>
              </div>
            </fieldset>
            <div>
              <label htmlFor="diet">宗教或飲食習慣（可選）</label>
              <select id="diet" value={form.diet || 'none'} onChange={(e) => update({ diet: e.target.value })}>
                <option value="none">沒有特別要求</option>
                <option value="halal">清真</option>
                <option value="veg">素食</option>
                <option value="other">過敏或其他特殊飲食</option>
              </select>
            </div>
          </div>
        </form>

        <div>
          <div className="toolbar no-print">
            <p className="muted" style={{ margin: 0 }}>已勾選 {packed} / {items.length} 項</p>
            <button type="button" className="btn btn-primary" onClick={() => window.print()}>列印打包清單</button>
            <SpeakButton text={speakText} />
          </div>
          <article className="print-sheet" style={{ marginTop: '1rem' }}>
            <h1>72 小時逃生包清單</h1>
            <p>{region.flag} {region.name} · {form.people} 人{form.infant ? ' · 嬰幼兒' : ''}{form.elder ? ' · 長者' : ''}{form.pet ? ' · 寵物' : ''}{form.diet === 'halal' ? ' · 清真飲食' : form.diet === 'veg' ? ' · 素食' : form.diet === 'other' ? ' · 特殊飲食' : ''}</p>
            {categories.map((category) => (
              <section key={category}>
                <h2>{category}</h2>
                <ul className="check-list">
                  {items.filter((item) => item.category === category).map((item) => (
                    <li key={item.id} className={form.checked?.[item.id] ? 'checked' : ''}>
                      <input
                        id={item.id}
                        type="checkbox"
                        checked={!!form.checked?.[item.id]}
                        onChange={() => toggleItem(item.id)}
                      />
                      <label htmlFor={item.id}>
                        {item.label}
                        {item.reason && <span className="muted"> — {item.reason}</span>}
                      </label>
                      {item.qty && <span className="qty">{item.qty}</span>}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
            <p className="disclaimer">
              本計劃僅供教育用途，請同時遵從當地政府與救援單位指示。本站不取代官方預警或現場指揮。此清單不是購物結帳，也不連結任何商店。
            </p>
          </article>
        </div>
      </div>
    </div>
  )
}
