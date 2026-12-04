import { useEffect, useMemo } from 'react'
import PageBanner from '../components/PageBanner.jsx'
import SpeakButton from '../components/SpeakButton.jsx'
import UiIcon, { IconField } from '../components/UiIcon.jsx'
import { buildBagList, regionsFor } from '../data/bag.js'
import { useLocalStorage } from '../hooks/useLocalStorage.js'
import { useLocale } from '../locale.jsx'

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
  const { locale, t } = useLocale()
  const regions = regionsFor(locale)
  const [form, setForm] = useLocalStorage('noah-ark-bag', INITIAL)
  const regionId = regions.some((item) => item.id === form.regionId) ? form.regionId : 'hk'
  const result = useMemo(() => buildBagList({ ...form, regionId }, locale), [form, regionId, locale])

  useEffect(() => {
    if (form.regionId === regionId) return
    setForm((prev) => (prev.regionId === regionId ? prev : { ...prev, regionId }))
  }, [form.regionId, regionId, setForm])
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
  const speakText = t(
    `個人化逃生包。地區：${region.name}。清單共 ${items.length} 項，已勾選 ${packed} 項。`,
    `Go bag. Place: ${region.name}. ${items.length} items, ${packed} ticked.`,
  )

  return (
    <>
    <PageBanner
      kicker={t('個人化逃生包', 'Go bag')}
      title={t('逃生包清單', 'Go-bag list')}
      photo="/photos/activity-bag.jpg"
      alt={t('學員整理逃生包', 'An adult packing a go bag')}
    >
      <p className="studio-lede">{t('按地區、人數和飲食，列出三天用的物資。', 'Place, the number of people, and diet shape a three-day supply list.')}</p>
    </PageBanner>
    <div className="container page-hero">
      <div className="split tools">
        <form className="card sticky-panel no-print" onSubmit={(e) => e.preventDefault()}>
          <h2>{t('你的條件', 'Your conditions')}</h2>
          <div className="stack">
            <div>
              <label htmlFor="region">{t('國家或地區', 'Place')}</label>
              <IconField icon="pin">
                <select id="region" value={regionId} onChange={(e) => update({ regionId: e.target.value })}>
                  {regions.map((item) => (
                    <option key={item.id} value={item.id}>{item.flag} {item.name}</option>
                  ))}
                </select>
              </IconField>
              <p className="hint">{region.flag} {region.name}：{region.note}</p>
            </div>
            <div>
              <label htmlFor="people">{t('家庭人數（計算食水與食物）', 'People in the household (for water and food)')}</label>
              <IconField icon="people">
                <select id="people" value={form.people} onChange={(e) => update({ people: Number(e.target.value) })}>
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => <option key={n} value={n}>{n} {t('人', 'people')}</option>)}
                </select>
              </IconField>
            </div>
            <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
              <legend className="legend">{t('需要特別準備的家人', 'People who need extra packing')}</legend>
              <div className="choice-grid">
                <label className="choice">
                  <input type="checkbox" checked={!!form.infant} onChange={(e) => update({ infant: e.target.checked })} />
                  <UiIcon name="baby" />
                  <span>{t('嬰幼兒', 'Baby or toddler')}</span>
                </label>
                <label className="choice">
                  <input type="checkbox" checked={!!form.elder} onChange={(e) => update({ elder: e.target.checked })} />
                  <UiIcon name="elder" />
                  <span>{t('長者（處方藥與大字藥單）', 'Older person (prescriptions and a large-type list)')}</span>
                </label>
                <label className="choice">
                  <input type="checkbox" checked={!!form.pet} onChange={(e) => update({ pet: e.target.checked })} />
                  <UiIcon name="paw" />
                  <span>{t('寵物', 'Pet')}</span>
                </label>
              </div>
            </fieldset>
            <div>
              <label htmlFor="diet">{t('宗教或飲食習慣（可選）', 'Diet (optional)')}</label>
              <IconField icon="utensils">
              <select id="diet" value={form.diet || 'none'} onChange={(e) => update({ diet: e.target.value })}>
                <option value="none">{t('沒有特別要求', 'No specific diet')}</option>
                <option value="halal">{t('清真', 'Halal')}</option>
                <option value="veg">{t('素食', 'Vegetarian')}</option>
                <option value="other">{t('過敏或其他特殊飲食', 'Allergy or another diet')}</option>
              </select>
              </IconField>
            </div>
          </div>
        </form>

        <div>
          <div className="toolbar no-print">
            <p className="muted" style={{ margin: 0 }}>{t(`已勾選 ${packed} / ${items.length} 項`, `${packed} / ${items.length} ticked`)}</p>
            <button type="button" className="btn btn-primary" onClick={() => window.print()}><UiIcon name="print" />{t('列印打包清單', 'Print the packing list')}</button>
            <SpeakButton text={speakText} />
          </div>
          <article className="print-sheet" style={{ marginTop: '1rem' }}>
            <h1>{t('72 小時逃生包清單', '72-hour go-bag list')}</h1>
            <p>{region.flag} {region.name} · {form.people} {t('人', 'people')}{form.infant ? t(' · 嬰幼兒', ' · baby') : ''}{form.elder ? t(' · 長者', ' · older person') : ''}{form.pet ? t(' · 寵物', ' · pet') : ''}{form.diet === 'halal' ? t(' · 清真飲食', ' · halal') : form.diet === 'veg' ? t(' · 素食', ' · vegetarian') : form.diet === 'other' ? t(' · 特殊飲食', ' · specific diet') : ''}</p>
            {categories.map((category) => {
              const heading = items.find((item) => item.category === category)
              return (
              <section key={category}>
                <h2 className="with-icon"><UiIcon name={heading.categoryIcon} />{category}</h2>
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
                        <UiIcon name={item.icon} />
                        <span>
                          {item.label}
                          {item.reason && <span className="muted"> — {item.reason}</span>}
                        </span>
                      </label>
                      {item.qty && <span className="qty">{item.qty}</span>}
                    </li>
                  ))}
                </ul>
              </section>
              )
            })}
            <p className="disclaimer">
              {t('本計劃僅供教育用途，請同時遵從當地政府與救援單位指示。本站不取代官方預警或現場指揮。此清單不是購物結帳，也不連結任何商店。', 'This list is for education. Follow local government and rescue services. The site does not replace official warnings. This is not a checkout and it links to no shop.')}
            </p>
          </article>
        </div>
      </div>
    </div>
    </>
  )
}
