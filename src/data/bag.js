export const REGIONS = [
  { id: 'hk', name: '香港', flag: '🇭🇰', climate: 'tropical', emergency: '999', note: '留意天文台風球、暴雨與山泥傾瀉警告。' },
  { id: 'tw', name: '台灣', flag: '🇹🇼', climate: 'subtropical', emergency: '119（火災／救護）、110（警察）', note: '留意中央氣象署颱風、豪雨與地震資訊。' },
  { id: 'mo', name: '澳門', flag: '🇲🇴', climate: 'tropical', emergency: '999', note: '留意氣象局熱帶氣旋與暴雨預警。' },
  { id: 'jp', name: '日本', flag: '🇯🇵', climate: 'temperate', emergency: '119（消防／急救）、110（警察）', note: '留意氣象廳地震、津波與避難指示。' },
  { id: 'other-tropical', name: '其他熱帶／亞熱帶地區', flag: '🌏', climate: 'tropical', emergency: '當地緊急熱線', note: '請填上當地官方預警渠道與緊急電話。' },
  { id: 'other-temperate', name: '其他溫帶地區', flag: '🌏', climate: 'temperate', emergency: '當地緊急熱線', note: '請按冬季寒冷與夏季高溫分別加添衣物與食水。' },
  { id: 'other-cold', name: '高地或寒冷地區', flag: '❄️', climate: 'cold', emergency: '當地緊急熱線', note: '保暖與防水比一般城市更重要。' },
]

export function buildBagList(opts) {
  const region = REGIONS.find((r) => r.id === opts.regionId) || REGIONS[0]
  const people = Math.max(1, Number(opts.people) || 1)
  const days = 3
  const litres = people * days * 3
  const items = []

  const add = (category, label, qty, reason) => {
    items.push({
      id: `${category}-${label}`,
      category,
      label,
      qty,
      reason,
    })
  }

  add('食水與食物', '飲用水（每人每日約 3 公升，備 3 天）', `約 ${litres} 公升`, '基礎 72 小時用量')
  add('食水與食物', '不需烹煮的乾糧、罐頭或能量棒', `${people * 3} 人日份`, '停電停燃氣時仍可進食')
  add('食水與食物', '開罐器與可重複使用餐具', '1 套', '避免依賴電力')
  add('照明與通訊', '手電筒與備用電池', '1 支以上', '停電時照明')
  add('照明與通訊', '手動或電池收音機', '1 部', '接收官方廣播')
  add('照明與通訊', '移動電源與充電線', '1 個以上', '保持通訊')
  add('照明與通訊', '哨子', '每人 1 個', '被困時求救')
  add('醫療與衛生', '基本急救包（紗布、膠布、消毒用品）', '1 份', '處理輕傷')
  add('醫療與衛生', '常用藥與備用眼鏡／隱形眼鏡', '至少 3 天', '中斷補給時仍可維持')
  add('醫療與衛生', '口罩、手套、濕纸巾與垃圾袋', '足夠 3 天', '衛生與簡單防護')
  add('證件與現金', '身份證明、保險與產權文件副本（防水袋）', '1 套', '證件可能無法立即補領')
  add('證件與現金', '少量現金（包括硬幣）', '適量', '電子支付可能中斷')
  add('工具與防護', '多用途工具或小刀', '1 件', '一般應急')
  add('工具與防護', '應急毯或薄毯', `${people} 張`, '保暖與遮蓋')
  add('工具與防護', '輕便雨衣或防水袋', `${people} 件`, '風雨天氣移動')
  add('工具與防護', '紙本地圖與紙筆', '1 份', '網絡可能中斷')

  if (region.climate === 'tropical' || region.climate === 'subtropical') {
    add('地區與氣候加添', '額外食水與電解質補充', '額外 1 天份', `${region.name}氣候炎熱，脫水風險較高`)
    add('地區與氣候加添', '防曬、帽子與防蚊用品', '1 份', '戶外等候或臨時避難時使用')
  }
  if (region.climate === 'temperate') {
    add('地區與氣候加添', '可層疊的長袖衣物', `${people} 套`, '日夜溫差較大')
  }
  if (region.climate === 'cold') {
    add('地區與氣候加添', '保暖外套、帽、手套與羊毛襪', `${people} 套`, '寒冷或高地環境')
    add('地區與氣候加添', '額外保暖毯或睡袋', `${people} 份`, '停電時室內亦可能急速降溫')
  }

  if (opts.infant) {
    add('嬰幼兒', '配方奶或副食品、清潔食水與奶瓶', '3 天份以上', '嬰幼兒飲食不能中斷')
    add('嬰幼兒', '尿片、濕紙巾與替換衣物', '3 天份以上', '衛生與保暖')
    add('嬰幼兒', '背帶或輕便推車、安撫物品', '1 份', '撤離時騰出雙手')
  }

  if (opts.elder) {
    add('長者', '處方藥物（建議 7 至 14 天）及大字藥物清單', '1 份', '藥房可能暫停，清單方便他人協助')
    add('長者', '備用眼鏡、助聽器電池或助行用品', '按需要', '維持行動與溝通')
    add('長者', '常用醫療資料卡（過敏、病況、主治診所）', '1 張', '以便救援或醫護人員了解')
  }

  if (opts.diet === 'halal') {
    add('飲食習慣', '清真標示的罐頭、乾糧與零食', `${people * 3} 人日份`, '避難時仍能符合清真飲食')
    add('飲食習慣', '核對急救用品成分（如明膠）', '1 次檢查', '如需替代，預先換成合適品牌')
  } else if (opts.diet === 'veg') {
    add('飲食習慣', '素食罐頭、豆類與堅果等替代蛋白', `${people * 3} 人日份`, '應急食物亦符合素食習慣')
  } else if (opts.diet === 'other') {
    add('飲食習慣', '按過敏或特殊飲食預備可安全進食的食物', `${people * 3} 人日份`, '避免緊急時誤食')
  }

  if (opts.pet) {
    add('寵物', '寵物飼料與食水', '3 天份以上', '寵物同樣需要備災')
    add('寵物', '拉繩、籠或提袋、項圈名牌', '1 套', '撤離與防走失')
    add('寵物', '疫苗或健康紀錄副本、外出碗盤', '1 份', '臨時安置時可能需要')
  }

  add('備註', `記下當地緊急電話：${region.emergency}`, '1 張卡片', region.note)

  return { region, items }
}
