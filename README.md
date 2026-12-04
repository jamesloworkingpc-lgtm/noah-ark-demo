# 現代挪亞方舟

「現代挪亞方舟」防災教育網站，可在本機預覽。公開介面有繁體中文與英文（網址加 `/en`，或用頁首的「中文 / EN」）。無需登入，也沒有後端；表單與工具答案會寫入瀏覽器的 `localStorage`。

## 本機預覽

需要已安裝 Node.js（建議 20 或以上）與 npm。

```bash
cd noah-ark-demo
npm install
npm run dev
```

終端機會顯示本機網址（預設為 `http://localhost:5173`）。按提示在瀏覽器開啟即可點擊全部頁面與工具。

如需產出靜態檔並預覽：

```bash
npm run build
npm run preview
```

預覽網址預設為 `http://localhost:4173`。

接下來做什麼見 [PLANNING.md](PLANNING.md)，做到哪裡見 [PROGRESS.md](PROGRESS.md)，介面風格見 [UI-STYLE.md](UI-STYLE.md)。

## 可用頁面

| 路徑 | 內容 |
| --- | --- |
| `/` | 首頁：機構介紹、課程滑塊、工作坊、最新消息 |
| `/about` | 認識我們 |
| `/learn` | 四門一日課程 |
| `/courses` | 兩門工作坊並排比較；英文為 `/en/courses` |
| `/learn/earthquake` | 地震一日課程、測驗、清單、報名 |
| `/learn/typhoon-flood` | 颱風／洪水一日課程、測驗、清單、報名 |
| `/learn/fire` | 火災一日課程、測驗、清單、報名 |
| `/learn/industrial` | 工業事故一日課程、測驗、清單、報名 |
| `/plan` | **P0** 家庭防災計劃：多步驟表單，產生可列印的一頁紙計劃 |
| `/bag` | **P0** 個人化逃生包：依地區、氣候、家人與飲食產生可勾選清單 |
| `/family` | 家庭團隊簡化版 v1：分工與演練日期 |
| `/organizations` | 機構合作說明與查詢表 |
| `/contact` | 個人查詢：姓名、電郵、訊息 |
| `/resources` | 資源下載入口 |
| `/resources/kit-72` 等 | 四份可列印教材 |
| `/kids`、`/kids/quake`、`/kids/fire` | 兒童版與兩則故事 |
| `/care` | 可選的社區關懷模組（只從機構合作頁或頁腳進入） |

右上角可切換「標準版／長輩大字版」，設定會記住。部分步驟提供「朗讀」（使用瀏覽器 `speechSynthesis`）。列印或「下載」使用瀏覽器列印對話框（`window.print`），可另存為 PDF。

## 注意事項

- 內容僅供教育用途，不取代官方預警或現場指揮。
- 不宣稱任何國際機構的官方合作、認可或認證。
- 沒有電商、收費、即時預警 API、登入或後台。
- 公開頁面保持中立，不要求信仰；關懷模組為可選，不出現在主選單。
