# T002 Cyber Security

## 樣板定位
「NODEGUARD 影衛資安」是一套企業資安顧問與風險監控樣板，版型依 Dashboard / Data 信任型設計，重點是風險儀表、監控數據、控制成效與案例證明。

## 打開方式
直接在瀏覽器開啟 `index.html`，或透過靜態伺服器瀏覽。12 個頁面可直接互相連結，不需安裝任何套件。

## 固定頁面
- 首頁：index.html
- 關於：about.html
- 解決方案：services.html
- 方案詳情：service-detail.html
- 案例：portfolio.html
- 客戶回饋：reviews.html
- 常見問題：faq.html
- 評估預約：booking.html
- 導入流程：process.html
- 威脅研究：blog.html
- 文章詳情：blog-detail.html
- 聯絡：contact.html

## 互動
- 手機右側漢堡選單
- FAQ 展開／收合
- 預約表單假送出與成功提示
- 平滑錨點捲動

## 修改重點
主要視覺與版面位於 `assets/css/style.css`；手機版位於 `assets/css/responsive.css`；選單、表單與 FAQ 位於 `assets/js/main.js`。

## SEO
每頁包含繁體中文 title、meta description、canonical placeholder、OG 標籤、語意化區塊與 h1/h2。公司頁面包含 Organization Schema，文章頁包含 Article Schema。

## 圖片
圖片僅作設計示意，正式交付前請替換為客戶授權素材。來源紀錄見 `assets/img/image-sources.md`。

## 交付核對與預覽檔

完成於 2026-12-02，已完成檔案存在檢查：

- 固定 12 頁：完整
  - index.html, about.html, services.html, service-detail.html, portfolio.html, reviews.html, faq.html, booking.html, process.html, blog.html, blog-detail.html, contact.html
- `assets/css/style.css`：存在
- `assets/css/responsive.css`：存在
- `assets/js/main.js`：存在
- `template.json`：存在
- `tags.json`：存在
- `prompt.md`：存在
- `README.md`：存在
- `assets/img/image-sources.md`：存在
- 樣板預覽：`assets/img/preview.jpg`（已建立）
- 主展示預覽：`../../assets/img/previews/template-002.jpg`（已建立）
- ZIP 壓縮檔：未建立

檔案總數包含 12 頁、兩份 CSS、主互動 JS、五份規格／說明檔與預覽圖共 21 個檔案。

## 版型重新審核
Hero 採指揮中心分欄與風險儀表；服務採資料 Dock；作品採案例時間線與證據網格；內頁採章節＋表格＋證據圖；頁尾採監控狀態列。這些結構依 layout-assignment 的指定 Hero、Navigation、Content Rhythm、Image Strategy 獨立設計，不沿用其他產業版型。

