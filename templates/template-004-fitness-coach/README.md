# T004 Fitness Coach

## 樣板定位
「FORGE」是一套個人化力量與體能訓練網站，版型依 Split Trust 專業信任型設計，重點是教練權威、動態力量、進度回測與學員成果。

## 打開方式
直接開啟 `index.html`，或透過靜態伺服器瀏覽。固定 12 頁可直接連結，不需安裝套件。

## 固定頁面
- 首頁：index.html
- 教練介紹：about.html
- 訓練方案：services.html
- 方案詳情：service-detail.html
- 成果案例：portfolio.html
- 學員回饋：reviews.html
- 常見問題：faq.html
- 體能評估預約：booking.html
- 訓練流程：process.html
- 訓練筆記：blog.html
- 文章詳情：blog-detail.html
- 聯絡：contact.html

## 互動
- 手機右側漢堡選單
- FAQ 展開／收合
- 體能評估表單假送出
- 平滑錨點捲動

## 修改重點
主要版面位於 `assets/css/style.css`；RWD 位於 `assets/css/responsive.css`；選單與表單位於 `assets/js/main.js`。

## SEO
每頁包含繁體中文 title、meta description、canonical placeholder、OG 標籤、語意化區塊與 h1/h2。實體工作室可使用 HealthClub LocalBusiness Schema，文章頁包含 Article Schema。

## 圖片
圖片僅作設計示意，正式交付前請替換授權素材。來源紀錄見 `assets/img/image-sources.md`。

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
- 主展示預覽：`../../assets/img/previews/template-004.jpg`（已建立）
- ZIP 壓縮檔：未建立

檔案總數包含 12 頁、兩份 CSS、主互動 JS、五份規格／說明檔與預覽圖共 21 個檔案。

## 版型重新審核
Hero 採動態教練雙欄與基線數據；服務採訓練軌道分欄；作品採進度故事面板；內頁採評估、週期與回測證據節奏；頁尾採教練聯絡與訓練辨識。版型依 layout-assignment 的 Kinetic Coach Split、Performance Proof 與 Athletic Image Strategy 獨立設計，不沿用醫療或一般健身卡片版。

