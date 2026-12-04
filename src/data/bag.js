export const REGIONS = [
  { id: 'hk', name: '香港', nameEn: 'Hong Kong', flag: '🇭🇰', climate: 'tropical', emergency: '999', emergencyEn: '999', note: '留意天文台風球、暴雨與山泥傾瀉警告。', noteEn: 'Watch Hong Kong Observatory signals, rainstorms, and landslide warnings.' },
  { id: 'mo', name: '澳門', nameEn: 'Macao', flag: '🇲🇴', climate: 'tropical', emergency: '999', emergencyEn: '999', note: '留意氣象局熱帶氣旋與暴雨預警。', noteEn: 'Watch the Meteorological and Geophysical Bureau for cyclones and rainstorms.' },
  { id: 'jp', name: '日本', nameEn: 'Japan', flag: '🇯🇵', climate: 'temperate', emergency: '119（消防／急救）、110（警察）', emergencyEn: '119 (fire and ambulance), 110 (police)', note: '留意氣象廳地震、津波與避難指示。', noteEn: 'Watch the Japan Meteorological Agency for earthquakes, tsunami, and evacuation orders.' },
  { id: 'other-tropical', name: '其他熱帶／亞熱帶地區', nameEn: 'Another tropical or subtropical place', flag: '🌏', climate: 'tropical', emergency: '當地緊急熱線', emergencyEn: 'The local emergency number', note: '請填上當地官方預警渠道與緊急電話。', noteEn: 'Write down the local official warning channel and emergency number.' },
  { id: 'other-temperate', name: '其他溫帶地區', nameEn: 'Another temperate place', flag: '🌏', climate: 'temperate', emergency: '當地緊急熱線', emergencyEn: 'The local emergency number', note: '請按冬季寒冷與夏季高溫分別加添衣物與食水。', noteEn: 'Add clothing for cold winters and extra water for hot summers.' },
  { id: 'other-cold', name: '高地或寒冷地區', nameEn: 'Highland or cold place', flag: '❄️', climate: 'cold', emergency: '當地緊急熱線', emergencyEn: 'The local emergency number', note: '保暖與防水比一般城市更重要。', noteEn: 'Warmth and waterproofing matter more than in a mild city.' },
]

export function regionsFor(locale) {
  if (locale !== 'en') return REGIONS
  return REGIONS.map((region) => ({
    ...region,
    name: region.nameEn,
    emergency: region.emergencyEn,
    note: region.noteEn,
  }))
}

export function buildBagList(opts, locale = 'zh-Hant') {
  const tr = (zh, en) => (locale === 'en' ? en : zh)
  const region = regionsFor(locale).find((r) => r.id === opts.regionId) || regionsFor(locale)[0]
  const people = Math.max(1, Number(opts.people) || 1)
  const days = 3
  const litres = people * days * 3
  const items = []

  const groups = {
    water: { label: tr('食水與食物', 'Water and food'), icon: 'drop' },
    light: { label: tr('照明與通訊', 'Light and communication'), icon: 'torch' },
    care: { label: tr('醫療與衛生', 'Care and hygiene'), icon: 'cross' },
    papers: { label: tr('證件與現金', 'Documents and cash'), icon: 'doc' },
    tools: { label: tr('工具與防護', 'Tools and protection'), icon: 'knife' },
    place: { label: tr('地區與氣候加添', 'Place and climate'), icon: 'sun' },
    baby: { label: tr('嬰幼兒', 'Baby'), icon: 'baby' },
    elder: { label: tr('長者', 'Older person'), icon: 'elder' },
    diet: { label: tr('飲食習慣', 'Diet'), icon: 'utensils' },
    pet: { label: tr('寵物', 'Pet'), icon: 'paw' },
    note: { label: tr('備註', 'Note'), icon: 'card' },
  }

  const add = (id, group, label, qty, reason, icon) => {
    items.push({
      id,
      category: group.label,
      categoryIcon: group.icon,
      label,
      qty,
      reason,
      icon,
    })
  }

  const { water, light, care, papers, tools, place, baby, elder, diet: dietCat, pet, note } = groups

  add('water', water, tr('飲用水（每人每日約 3 公升，備 3 天）', 'Drinking water (about 3 litres per person per day, for 3 days)'), tr(`約 ${litres} 公升`, `About ${litres} litres`), tr('基礎 72 小時用量', 'A basic 72-hour amount'), 'drop')
  add('food', water, tr('不需烹煮的乾糧、罐頭或能量棒', 'Food that needs no cooking: dry food, tins, or bars'), tr(`${people * 3} 人日份`, `${people * 3} person-days`), tr('停電停燃氣時仍可進食', 'Edible if power and gas stop'), 'tin')
  add('opener', water, tr('開罐器與可重複使用餐具', 'A tin opener and reusable utensils'), tr('1 套', '1 set'), tr('避免依賴電力', 'Does not need power'), 'utensils')
  add('torch', light, tr('手電筒與備用電池', 'A torch and spare batteries'), tr('1 支以上', 'At least 1'), tr('停電時照明', 'Light in a blackout'), 'torch')
  add('radio', light, tr('手動或電池收音機', 'A hand-crank or battery radio'), tr('1 部', '1'), tr('接收官方廣播', 'Official broadcasts'), 'radio')
  add('power', light, tr('移動電源與充電線', 'A power bank and cables'), tr('1 個以上', 'At least 1'), tr('保持通訊', 'Keep a phone charged'), 'battery')
  add('whistle', light, tr('哨子', 'A whistle'), tr('每人 1 個', '1 per person'), tr('被困時求救', 'A signal if you are trapped'), 'whistle')
  add('aid', care, tr('基本急救包（紗布、膠布、消毒用品）', 'A small aid kit (gauze, plasters, cleaner)'), tr('1 份', '1'), tr('處理輕傷', 'For minor injuries'), 'cross')
  add('meds', care, tr('常用藥與備用眼鏡／隱形眼鏡', 'Daily medicine and spare glasses or lenses'), tr('至少 3 天', 'At least 3 days'), tr('中斷補給時仍可維持', 'Covers a break in supply'), 'pill')
  add('hygiene', care, tr('口罩、手套、濕纸巾與垃圾袋', 'Masks, gloves, wipes, and rubbish bags'), tr('足夠 3 天', 'Enough for 3 days'), tr('衛生與簡單防護', 'Hygiene and simple protection'), 'mask')
  add('docs', papers, tr('身份證明、保險與產權文件副本（防水袋）', 'Copies of identity, insurance, and property papers in a dry bag'), tr('1 套', '1 set'), tr('證件可能無法立即補領', 'Replacing papers may take time'), 'doc')
  add('cash', papers, tr('少量現金（包括硬幣）', 'A little cash, including coins'), tr('適量', 'A small amount'), tr('電子支付可能中斷', 'Card payments may stop'), 'coins')
  add('knife', tools, tr('多用途工具或小刀', 'A multi-tool or small knife'), tr('1 件', '1'), tr('一般應急', 'General tasks'), 'knife')
  add('blanket', tools, tr('應急毯或薄毯', 'An emergency blanket or a light blanket'), tr(`${people} 張`, `${people}`), tr('保暖與遮蓋', 'Warmth and cover'), 'blanket')
  add('rain', tools, tr('輕便雨衣或防水袋', 'A light raincoat or a dry bag'), tr(`${people} 件`, `${people}`), tr('風雨天氣移動', 'Moving in wind and rain'), 'coat')
  add('map', tools, tr('紙本地圖與紙筆', 'A paper map and a pen'), tr('1 份', '1'), tr('網絡可能中斷', 'The network may be down'), 'map')

  if (region.climate === 'tropical' || region.climate === 'subtropical') {
    add('extra-water', place, tr('額外食水與電解質補充', 'Extra water and electrolytes'), tr('額外 1 天份', '1 extra day'), tr(`${region.name}氣候炎熱，脫水風險較高`, `${region.name} is hot, so dehydration is a higher risk`), 'drop')
    add('sun', place, tr('防曬、帽子與防蚊用品', 'Sun protection, a hat, and insect repellent'), tr('1 份', '1'), tr('戶外等候或臨時避難時使用', 'For waiting outdoors or in a temporary shelter'), 'sun')
  }
  if (region.climate === 'temperate') {
    add('layers', place, tr('可層疊的長袖衣物', 'Layers, including long sleeves'), tr(`${people} 套`, `${people} sets`), tr('日夜溫差較大', 'Days and nights differ'), 'shirt')
  }
  if (region.climate === 'cold') {
    add('warm', place, tr('保暖外套、帽、手套與羊毛襪', 'A warm coat, hat, gloves, and wool socks'), tr(`${people} 套`, `${people} sets`), tr('寒冷或高地環境', 'Cold or highland conditions'), 'coat')
    add('sleep', place, tr('額外保暖毯或睡袋', 'An extra blanket or a sleeping bag'), tr(`${people} 份`, `${people}`), tr('停電時室內亦可能急速降溫', 'Indoors can cool fast in a blackout'), 'blanket')
  }

  if (opts.infant) {
    add('formula', baby, tr('配方奶或副食品、清潔食水與奶瓶', 'Formula or baby food, clean water, and a bottle'), tr('3 天份以上', 'More than 3 days'), tr('嬰幼兒飲食不能中斷', 'A baby’s food cannot stop'), 'bottle')
    add('nappies', baby, tr('尿片、濕紙巾與替換衣物', 'Nappies, wipes, and spare clothes'), tr('3 天份以上', 'More than 3 days'), tr('衛生與保暖', 'Hygiene and warmth'), 'baby')
    add('carrier', baby, tr('背帶或輕便推車、安撫物品', 'A carrier or light stroller, and a comfort item'), tr('1 份', '1'), tr('撤離時騰出雙手', 'Keeps your hands free when you leave'), 'bag')
  }

  if (opts.elder) {
    add('rx', elder, tr('處方藥物（建議 7 至 14 天）及大字藥物清單', 'Prescription medicine (7 to 14 days) and a large-type list'), tr('1 份', '1'), tr('藥房可能暫停，清單方便他人協助', 'A pharmacy may close. The list helps someone else help'), 'pill')
    add('aids', elder, tr('備用眼鏡、助聽器電池或助行用品', 'Spare glasses, hearing-aid batteries, or a walking aid'), tr('按需要', 'As needed'), tr('維持行動與溝通', 'Keeps movement and conversation possible'), 'glasses')
    add('medcard', elder, tr('常用醫療資料卡（過敏、病況、主治診所）', 'A card with allergies, conditions, and the usual clinic'), tr('1 張', '1 card'), tr('以便救援或醫護人員了解', 'So rescuers and clinicians can see it'), 'card')
  }

  if (opts.diet === 'halal') {
    add('halal-food', dietCat, tr('清真標示的罐頭、乾糧與零食', 'Tins, dry food, and snacks marked halal'), tr(`${people * 3} 人日份`, `${people * 3} person-days`), tr('避難時仍能符合清真飲食', 'Food you can still eat'), 'tin')
    add('halal-kit', dietCat, tr('核對急救用品成分（如明膠）', 'Check aid-kit ingredients, such as gelatine'), tr('1 次檢查', 'Check once'), tr('如需替代，預先換成合適品牌', 'Swap in a suitable brand beforehand'), 'check')
  } else if (opts.diet === 'veg') {
    add('veg-food', dietCat, tr('素食罐頭、豆類與堅果等替代蛋白', 'Vegetarian tins, beans, nuts, and other protein'), tr(`${people * 3} 人日份`, `${people * 3} person-days`), tr('應急食物亦符合素食習慣', 'Emergency food that still fits a vegetarian diet'), 'tin')
  } else if (opts.diet === 'other') {
    add('other-food', dietCat, tr('按過敏或特殊飲食預備可安全進食的食物', 'Food that is safe for an allergy or a specific diet'), tr(`${people * 3} 人日份`, `${people * 3} person-days`), tr('避免緊急時誤食', 'Avoids the wrong food in a hurry'), 'utensils')
  }

  if (opts.pet) {
    add('pet-food', pet, tr('寵物飼料與食水', 'Pet food and water'), tr('3 天份以上', 'More than 3 days'), tr('寵物同樣需要備災', 'A pet needs a plan too'), 'paw')
    add('pet-lead', pet, tr('拉繩、籠或提袋、項圈名牌', 'A lead, carrier, and a collar with a name'), tr('1 套', '1 set'), tr('撤離與防走失', 'Leaving, and not getting lost'), 'bag')
    add('pet-record', pet, tr('疫苗或健康紀錄副本、外出碗盤', 'Copies of vaccine or health records, and a travel bowl'), tr('1 份', '1'), tr('臨時安置時可能需要', 'A temporary place may ask for them'), 'doc')
  }

  add('emergency-card', note, tr(`記下當地緊急電話：${region.emergency}`, `Write the local emergency number: ${region.emergency}`), tr('1 張卡片', '1 card'), region.note, 'phone')

  return { region, items }
}
