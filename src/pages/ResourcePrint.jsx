import { Link, Navigate, useParams } from 'react-router-dom'
import { RESOURCES } from '../data/resources.js'

export default function ResourcePrint() {
  const { id } = useParams()
  const resource = RESOURCES.find((item) => item.id === id)
  if (!resource) return <Navigate to="/resources" replace />

  return (
    <div className="container page-hero">
      <p className="eyebrow no-print"><Link to="/resources">資源下載</Link></p>
      <div className="toolbar no-print">
        <button type="button" className="btn btn-primary" onClick={() => window.print()}>列印此頁</button>
      </div>
      <article className="print-sheet" style={{ marginTop: '1rem' }}>
        <h1>{resource.title}</h1>
        {id === 'kit-72' && <Kit72 />}
        {id === 'contact-card' && <ContactCard />}
        {id === 'evac-map' && <EvacMap />}
        {id === 'first-aid' && <FirstAid />}
        <p className="disclaimer">本材料為原創或改寫的教育資料，並非官方認證文件。請同時遵從當地政府與救援單位指示。</p>
      </article>
    </div>
  )
}

function Kit72() {
  const groups = [
    { title: '通用 72 小時', items: ['食水（每人每日約 3 公升，備 3 天）', '不需烹煮的食物', '手電筒、備用電池、收音機', '移動電源與充電線', '急救包、常用藥、口罩', '證件副本與少量現金（防水袋）', '哨子、多用途工具、應急毯'] },
    { title: '地震加添', items: ['固定傢俬用的工具已完成檢查', '厚底鞋與手套，以防碎玻璃'] },
    { title: '颱風／洪水加添', items: ['防水袋、雨衣、擋水用品', '預先盛水與充電'] },
    { title: '火災加添', items: ['知道兩條走火路線', '滅火毯或適用的滅火筒（僅用於初起小火）'] },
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
  return (
    <section>
      <p>可剪下或複印後放入錢包、書包與逃生包。</p>
      <p><strong>姓名：</strong>______________________　<strong>電話：</strong>________________</p>
      <p><strong>家人聯絡：</strong>______________________</p>
      <p><strong>鄰居／附近親友：</strong>________________</p>
      <p><strong>區外親友：</strong>______________________</p>
      <p><strong>當地緊急熱線：</strong>__________________</p>
      <p><strong>附近集合點：</strong>____________________</p>
      <p><strong>較遠集合點：</strong>____________________</p>
      <p><strong>醫療備註（過敏、常用藥、血型如已知）：</strong></p>
      <p>________________________________________________</p>
    </section>
  )
}

function EvacMap() {
  return (
    <section>
      <p>請用筆標示：住家位置、兩條撤離路線、附近與較遠集合點、樓梯出口、鄰近診所或醫院，以及不應靠近的危險點（例如斜坡、加油站、低窪浸水處）。</p>
      <div style={{ border: '2px solid #14282c', height: '22rem', borderRadius: '0.4rem', margin: '1rem 0', background: 'repeating-linear-gradient(0deg, transparent, transparent 27px, #eadfcf 28px), repeating-linear-gradient(90deg, transparent, transparent 27px, #eadfcf 28px)' }} />
      <p>圖例：□ 住家　○ 附近集合點　◎ 較遠集合點　→ 路線　△ 注意地點</p>
      <p>北向：________　繪製日期：________　下一次更新：________</p>
    </section>
  )
}

function FirstAid() {
  return (
    <>
      <section>
        <h2>先確保現場安全</h2>
        <p>先判斷自己能否安全靠近。不安全就在遠處求救，不要增加傷者人數。</p>
      </section>
      <section>
        <h2>呼救</h2>
        <p>請旁邊的人撥打當地緊急熱線，清楚說明地點、人數與傷勢。自己則留在傷者身旁。</p>
      </section>
      <section>
        <h2>嚴重出血</h2>
        <p>用乾淨布塊直接加壓止血，傷肢盡量抬高（如無骨折懷疑）。不要除掉已浸透的布，再叠上新的繼續加壓。</p>
      </section>
      <section>
        <h2>燙傷</h2>
        <p>用流動涼水沖至少二十分鐘。不要塗牙膏、油或膏藥，不要刺破水泡，用清潔敷料輕輕覆蓋。</p>
      </section>
      <section>
        <h2>無反應、無正常呼吸</h2>
        <p>請人求救並尋找自動體外心臟除顫器（AED）。若受過訓練，開始胸外按壓；未受訓亦可依救援人員電話指示進行。此流程圖不能取代急救訓練。</p>
      </section>
    </>
  )
}
