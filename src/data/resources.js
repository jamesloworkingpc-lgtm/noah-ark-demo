export const RESOURCES = [
  {
    id: 'kit-72',
    title: '各災種 72 小時清單',
    titleEn: '72-hour list by hazard',
    summary: '食水、食物、照明、醫療、證件與分災種加添項目，可列印後逐項勾選。',
    summaryEn: 'Water, food, light, care, documents, and extras by hazard. Print it and tick the lines.',
  },
  {
    id: 'contact-card',
    title: '家庭聯絡卡',
    titleEn: 'Household contact card',
    summary: '可放進錢包或書包的緊急聯絡、集合點與醫療備註卡片。',
    summaryEn: 'A card for a wallet or a school bag: contacts, meeting points, and medical notes.',
  },
  {
    id: 'evac-map',
    title: '避難地圖空白範本',
    titleEn: 'Blank exit map',
    summary: '自行標示住家、兩個集合點、樓梯出口與鄰近醫療點。',
    summaryEn: 'Mark home, two meeting points, the stairs, and a nearby clinic.',
  },
  {
    id: 'first-aid',
    title: '急救流程圖',
    titleEn: 'First-aid sheet',
    summary: '止血、燙傷、復甦與求助的簡明步驟，只供教育用途。',
    summaryEn: 'Bleeding, burns, and calling for help, in short steps. For education only.',
  },
]

export function resourcesFor(locale) {
  if (locale !== 'en') return RESOURCES
  return RESOURCES.map((item) => ({
    ...item,
    title: item.titleEn,
    summary: item.summaryEn,
  }))
}
