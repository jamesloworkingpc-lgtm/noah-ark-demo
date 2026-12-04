import { LocaleLink, useLocale } from '../locale.jsx'

export default function Care() {
  const { t } = useLocale()
  return (
    <div className="container page-hero">
      <p className="eyebrow">{t('可選模組', 'Optional module')}</p>
      <h1>{t('社區關懷模組', 'Neighbourhood care')}</h1>
      <p className="lede">
        {t(
          '這是給機構自願啟用的附加頁面，不會出現在主要導覽。預設的公開網站仍保持中立、科學的防災內容，不要求任何信仰。',
          'Organisations can turn this extra page on. It is not in the main menu. The public site stays practical and asks for no faith.',
        )}
      </p>
      <div className="prose">
        <h2>{t('準備，也是為了鄰舍', 'Preparation is also for neighbours')}</h2>
        <p>
          {t(
            '方舟的故事常被用來提醒：在風雨還沒有來到以前，就為家人和身邊的人預留空間與資源。這個模組把同一件事寫得更具體——不是等待災難證明我們有多勇敢，而是在平常的日子先點算鄰居、物資與關顧的名單。',
            'The ark story is a reminder to set aside room and supplies for family and neighbours before the weather turns. This module makes that concrete: list neighbours, supplies, and who will look in on whom, on an ordinary day.',
          )}
        </p>
        <h2>{t('小組可以使用的起點', 'A starting list for a group')}</h2>
        <ul>
          <li>{t('列出樓層或街道上需要額外幫手的住戶（長者、行動不便、獨自照顧幼兒的家庭），只作內部關顧用途。', 'List households on the floor or street who may need extra help. Keep the list for care inside the group.')}</li>
          <li>{t('風季或演練前，兩人一組探訪並協助檢查食水、藥物與聯絡卡。', 'Before the wind season or a practice, visit in pairs and check water, medicine, and contact cards.')}</li>
          <li>{t('預先約定一個安全、開放的集合點，讓走散的鄰里知道往哪裡找人。', 'Agree a safe, open meeting point so separated neighbours know where to look.')}</li>
          <li>{t('把正確的官方預警渠道寫下來，避免在群組轉發來路不明的消息。', 'Write down the official warning channel so the group does not forward messages with no source.')}</li>
        </ul>
        <div className="callout">
          {t(
            '核心防災步驟（家庭計劃、逃生包、短課）與主站相同。本模組只補充「誰去關顧誰」的鄰里安排，並非獨立的救援指揮系統。',
            'The family plan, go bag, and lessons are the same as the main site. This module only adds who looks after whom. It is not a rescue command system.',
          )}
        </div>
        <p>
          {t('機構若希望啟用此模組，請先到 ', 'If an organisation wants this module, start at ')}
          <LocaleLink to="/organizations">{t('機構合作', 'Organisations')}</LocaleLink>
          {t(' 提交查詢。一般訪客可隨時 ', ' and send an enquiry. Other visitors can ')}
          <LocaleLink to="/">{t('返回首頁', 'return home')}</LocaleLink>
          {t('，繼續使用中立的公開內容。', ' and keep using the public pages.')}
        </p>
      </div>
    </div>
  )
}
