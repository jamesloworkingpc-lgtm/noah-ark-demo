export const AREAS = [
  { id: 'hk-nt-hill', label: '香港新界近山', hint: '較需留意山泥傾瀉與洪水／雨水引致的低窪水浸。', hazards: ['landslide', 'flood', 'typhoon', 'outage'] },
  { id: 'hk-urban', label: '香港市區', hint: '較需留意大廈火警、停電，以及颱風期間棚架與高空墮物。', hazards: ['fire', 'outage', 'typhoon'] },
  { id: 'hk-coast', label: '香港離島／海邊', hint: '較需留意風暴潮、渡輪中斷與颱風期間補給。', hazards: ['typhoon', 'flood', 'outage'] },
  { id: 'tw-north', label: '台灣北部', hint: '較需留意地震、颱風與豪雨。', hazards: ['quake', 'typhoon', 'flood'] },
  { id: 'tw-south', label: '台灣中南部', hint: '較需留意颱風、洪水與地震。', hazards: ['typhoon', 'flood', 'quake'] },
  { id: 'tw-east', label: '台灣東部', hint: '較需留意地震，以及颱風引致的交通中斷。', hazards: ['quake', 'typhoon', 'outage'] },
  { id: 'mo', label: '澳門', hint: '較需留意颱風、水浸與低層進水。', hazards: ['typhoon', 'flood', 'outage'] },
  { id: 'other', label: '其他城市或地區', hint: '請按當地常見災害勾選，並填上官方預警來源。', hazards: [] },
]

export const HOME_TYPES = [
  { id: 'tong-lau', label: '市區唐樓', hint: '預先確認後梯是否暢通，火災與停電時不要使用電梯（如有）。' },
  { id: 'highrise', label: '高層住宅／屋苑', hint: '記住至少兩條走火樓梯與地面集合點，準備停電時的照明與食水。' },
  { id: 'village', label: '鄉村屋／村屋', hint: '近山近河要預留往高處的路線，檢查排水與斜坡跡象。' },
  { id: 'house', label: '獨立屋或低層住宅', hint: '風季前固定室外物件，低窪房屋預備擋水與往高處的方案。' },
  { id: 'other', label: '宿舍／其他', hint: '了解管理員或機構的疏散指示，並有自己的集合與聯絡安排。' },
]

export const HAZARDS = [
  { id: 'quake', label: '地震' },
  { id: 'typhoon', label: '颱風／颶風' },
  { id: 'flood', label: '洪水／水浸' },
  { id: 'landslide', label: '山泥傾瀉' },
  { id: 'fire', label: '火災' },
  { id: 'outage', label: '停電' },
  { id: 'industrial', label: '工業事故' },
]

export const LANGUAGES = [
  { id: 'zh-Hant', label: '繁體中文' },
  { id: 'zh-Hans', label: '簡體中文' },
  { id: 'en', label: 'English' },
  { id: 'other', label: '其他語言' },
]

export function evacSummary(form) {
  const area = AREAS.find((a) => a.id === form.area) 
  const home = HOME_TYPES.find((h) => h.id === form.homeType)
  const hazards = HAZARDS.filter((h) => form.hazards?.includes(h.id)).map((h) => h.label)
  const lines = []

  if (home) lines.push(`住家類型：${home.label}。${home.hint}`)
  if (area) lines.push(`地區提示：${area.hint}`)
  if (hazards.length) lines.push(`你勾選的常見災害：${hazards.join('、')}。撤離時以官方指示為先，再按家庭計劃行動。`)

  if (form.hazards?.includes('fire') || form.homeType === 'tong-lau' || form.homeType === 'highrise') {
    lines.push('火警或濃煙：使用樓梯離開，不乘電梯；到地面後前往約定的戶外集合點。')
  }
  if (form.hazards?.includes('flood') || form.hazards?.includes('landslide') || form.area === 'hk-nt-hill') {
    lines.push('洪水或山泥傾瀉：不要穿越浸水路或泥漿，沿預先想好的路線往高處或指定避災中心。')
  }
  if (form.hazards?.includes('quake')) {
    lines.push('地震：搖晃時先就地防護，搖停後沿樓梯撤離，遠離海邊低地與已受損樓宇。')
  }
  if (form.hazards?.includes('industrial')) {
    lines.push('工業事故：先判斷當局要求的是撤離還是就地避難，迎風遠離煙霧，關閉門窗與空調。')
  }
  if (form.hasDisability) {
    lines.push('家中有行動或感官障礙成員：預先指定協助者、備用輔具，以及無需依賴電梯的撤離方式。')
  }
  if (form.hasInfant) lines.push('家中有嬰幼兒：撤離時使用背帶，預先把奶粉／尿片放入逃生包。')
  if (form.hasElder) lines.push('家中有長者：預留藥物與助行用品，避免趕路時分開。')
  if (form.hasPet) lines.push('有寵物：預先準備籠或拉繩，確認臨時安置是否接受寵物。')

  return lines
}

export function drillReminder(form) {
  const items = ['每半年至少走一次撤離路線，並更新聯絡電話。']
  if (form.hazards?.includes('typhoon') || form.hazards?.includes('flood') || form.area?.startsWith('hk') || form.area === 'mo') {
    items.push('每年四月風季前：檢查門窗、去水口、食水與藥物，並探望鄰近長者。')
  }
  if (form.hazards?.includes('quake') || form.area?.startsWith('tw') || form.area === 'jp') {
    items.push('每季一次：演練「趴下、掩護、穩住」，檢查傢俬固定與應急包效期。')
  }
  if (form.hazards?.includes('fire')) {
    items.push('每半年測試煙霧警報器，確認走火通道沒有雜物。')
  }
  items.push('時令轉換時（例如開學、換季），檢查藥單、衣物尺碼與寵物用品是否仍適用。')
  return items
}

export function defaultDuties(form) {
  const duties = [
    { role: '食水與食物', detail: '檢查存量、有效期，並在撤離時帶走。' },
    { role: '藥物與急救', detail: '更新藥單，準備常備藥與急救包。' },
    { role: '證件副本與現金', detail: '把副本放入防水袋，並準備少量現金。' },
  ]
  if (form.hasPet) duties.push({ role: '寵物', detail: '負責籠、飼料、紀錄與撤離時牽引。' })
  if (form.hasInfant) duties.push({ role: '嬰幼兒用品', detail: '負責奶粉、尿片、背帶與安撫物品。' })
  return duties
}
