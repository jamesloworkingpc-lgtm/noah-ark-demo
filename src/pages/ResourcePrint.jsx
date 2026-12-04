import { useParams } from 'react-router-dom'
import { resourcesFor } from '../data/resources.js'
import UiIcon from '../components/UiIcon.jsx'
import { LocaleLink, LocaleNavigate, useLocale } from '../locale.jsx'

export default function ResourcePrint() {
  const { id } = useParams()
  const { locale, t } = useLocale()
  const resource = resourcesFor(locale).find((item) => item.id === id)
  if (!resource) return <LocaleNavigate to="/resources" replace />

  return (
    <div className="container page-hero">
      <p className="eyebrow no-print"><LocaleLink to="/resources">{t('資源下載', 'Printables')}</LocaleLink></p>
      <div className="toolbar no-print">
        <button type="button" className="btn btn-primary" onClick={() => window.print()}><UiIcon name="print" />{t('列印此頁', 'Print this page')}</button>
      </div>
      <article className="print-sheet" style={{ marginTop: '1rem' }}>
        <h1>{resource.title}</h1>
        {id === 'kit-72' && <Kit72 />}
        {id === 'contact-card' && <ContactCard />}
        {id === 'evac-map' && <EvacMap />}
        {id === 'first-aid' && <FirstAid />}
        <p className="disclaimer">{t('本材料為原創或改寫的教育資料，並非官方認證文件。請同時遵從當地政府與救援單位指示。', 'This sheet is written for education. It is not an official form. Follow local government and rescue services.')}</p>
      </article>
    </div>
  )
}

function Kit72() {
  const { t } = useLocale()
  const groups = [
    { title: t('通用 72 小時', 'Shared 72 hours'), items: [t('食水（每人每日約 3 公升，備 3 天）', 'Water (about 3 litres per person per day, for 3 days)'), t('不需烹煮的食物', 'Food that needs no cooking'), t('手電筒、備用電池、收音機', 'Torch, spare batteries, radio'), t('移動電源與充電線', 'Power bank and cables'), t('急救包、常用藥、口罩', 'Aid kit, daily medicine, masks'), t('證件副本與少量現金（防水袋）', 'Document copies and a little cash in a dry bag'), t('哨子、多用途工具、應急毯', 'Whistle, multi-tool, emergency blanket')] },
    { title: t('地震加添', 'Earthquake extras'), items: [t('固定傢俬用的工具已完成檢查', 'Furniture fixings have been checked'), t('厚底鞋與手套，以防碎玻璃', 'Sturdy shoes and gloves for broken glass')] },
    { title: t('颱風／洪水加添', 'Typhoon and flood extras'), items: [t('防水袋、雨衣、擋水用品', 'Dry bags, raincoats, and flood boards'), t('預先盛水與充電', 'Fill water and charge devices beforehand')] },
    { title: t('火災加添', 'Fire extras'), items: [t('知道兩條走火路線', 'Know two stair routes'), t('滅火毯或適用的滅火筒（僅用於初起小火）', 'A fire blanket or extinguisher, only for a fire that has just started')] },
  ]
  return groups.map((group) => (
    <section key={group.title}>
      <h2>{group.title}</h2>
      <ul className="check-list">
        {group.items.map((item) => (
          <li key={item}>
            <input type="checkbox" id={item} />
            <label htmlFor={item}>{item}</label>
          </li>
        ))}
      </ul>
    </section>
  ))
}

function ContactCard() {
  const { t } = useLocale()
  return (
    <section>
      <p>{t('可剪下或複印後放入錢包、書包與逃生包。', 'Cut this out or copy it into a wallet, a school bag, and the go bag.')}</p>
      <p><strong>{t('姓名：', 'Name: ')}</strong>______________________　<strong>{t('電話：', 'Phone: ')}</strong>________________</p>
      <p><strong>{t('家人聯絡：', 'Family: ')}</strong>______________________</p>
      <p><strong>{t('鄰居／附近親友：', 'Neighbour or nearby relative: ')}</strong>________________</p>
      <p><strong>{t('區外親友：', 'Someone outside the district: ')}</strong>______________________</p>
      <p><strong>{t('當地緊急熱線：', 'Local emergency number: ')}</strong>__________________</p>
      <p><strong>{t('附近集合點：', 'Nearby meeting point: ')}</strong>____________________</p>
      <p><strong>{t('較遠集合點：', 'Farther meeting point: ')}</strong>____________________</p>
      <p><strong>{t('醫療備註（過敏、常用藥、血型如已知）：', 'Medical notes (allergies, daily medicine, blood type if known):')}</strong></p>
      <p>________________________________________________</p>
    </section>
  )
}

function EvacMap() {
  const { t } = useLocale()
  return (
    <section>
      <p>{t('請用筆標示：住家位置、兩條撤離路線、附近與較遠集合點、樓梯出口、鄰近診所或醫院，以及不應靠近的危險點（例如斜坡、加油站、低窪浸水處）。', 'Mark home, two exit routes, the near and far meeting points, the stairs, a clinic or hospital, and places to avoid, such as a slope, a petrol station, or low flood ground.')}</p>
      <div style={{ border: '2px solid #14282c', height: '22rem', borderRadius: '0.4rem', margin: '1rem 0', background: 'repeating-linear-gradient(0deg, transparent, transparent 27px, #eadfcf 28px), repeating-linear-gradient(90deg, transparent, transparent 27px, #eadfcf 28px)' }} />
      <p>{t('圖例：□ 住家　○ 附近集合點　◎ 較遠集合點　→ 路線　△ 注意地點', 'Key: □ home　○ nearby meeting point　◎ farther meeting point　→ route　△ caution')}</p>
      <p>{t('北向：________　繪製日期：________　下一次更新：________', 'North: ________　Drawn: ________　Next update: ________')}</p>
    </section>
  )
}

function FirstAid() {
  const { t } = useLocale()
  return (
    <>
      <section>
        <h2>{t('先確保現場安全', 'Make the scene safe first')}</h2>
        <p>{t('先判斷自己能否安全靠近。不安全就在遠處求救，不要增加傷者人數。', 'Decide whether you can approach safely. If not, call for help from a distance. Do not add another injured person.')}</p>
      </section>
      <section>
        <h2>{t('呼救', 'Call for help')}</h2>
        <p>{t('請旁邊的人撥打當地緊急熱線，清楚說明地點、人數與傷勢。自己則留在傷者身旁。', 'Ask someone nearby to call the local emergency number and describe the place, how many people, and the injuries. Stay with the person.')}</p>
      </section>
      <section>
        <h2>{t('嚴重出血', 'Severe bleeding')}</h2>
        <p>{t('用乾淨布塊直接加壓止血，傷肢盡量抬高（如無骨折懷疑）。不要除掉已浸透的布，再叠上新的繼續加壓。', 'Press a clean cloth on the bleed and raise the limb if a fracture is unlikely. Do not peel off a soaked cloth. Add another and keep pressing.')}</p>
      </section>
      <section>
        <h2>{t('燙傷', 'Burns')}</h2>
        <p>{t('用流動涼水沖至少二十分鐘。不要塗牙膏、油或膏藥，不要刺破水泡，用清潔敷料輕輕覆蓋。', 'Cool under running water for at least twenty minutes. Do not use toothpaste, oil, or ointment. Do not break blisters. Cover lightly with a clean dressing.')}</p>
      </section>
      <section>
        <h2>{t('無反應、無正常呼吸', 'Unresponsive, not breathing normally')}</h2>
        <p>{t('請人求救並尋找自動體外心臟除顫器（AED）。若受過訓練，開始胸外按壓；未受訓亦可依救援人員電話指示進行。此流程圖不能取代急救訓練。', 'Send someone for help and for an AED. If you are trained, start chest compressions. If you are not, follow the phone instructions from the emergency service. This sheet does not replace first-aid training.')}</p>
      </section>
    </>
  )
}
