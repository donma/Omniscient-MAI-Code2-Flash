# T005 Film Studio

## 樣板定位
「FRAME / 07」是一套影像製作與品牌影片工作室網站，版型依 Masonry / Portfolio 作品牆設計，重點是電影片段、製作流程、作品比例與片尾名單。

## 打開方式
直接開啟 `index.html`，或透過靜態伺服器瀏覽。固定 12 頁可直接連結，不需安裝套件。

## 固定頁面
- 首頁：index.html
- 工作室：about.html
- 製作服務：services.html
- 服務詳情：service-detail.html
- 作品牆：portfolio.html
- 合作回饋：reviews.html
- 常見問題：faq.html
- 專案簡報：booking.html
- 製作流程：process.html
- 製作筆記：blog.html
- 文章詳情：blog-detail.html
- 聯絡：contact.html

## 互動
- 手機右側漢堡選單
- FAQ 展開／收合
- 專案簡報表單假送出
- 平滑錨點捲動

## 修改重點
主要版面位於 `assets/css/style.css`；RWD 位於 `assets/css/responsive.css`；選單與表單位於 `assets/js/main.js`。

## SEO
每頁包含繁體中文 title、meta description、canonical placeholder、OG 標籤、語意化區塊與 h1/h2。工作室頁包含 Organization 與 LocalBusiness Schema，文章頁包含 Article Schema。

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
- 主展示預覽：`../../assets/img/previews/template-005.jpg`（已建立）
- ZIP 壓縮檔：未建立

檔案總數包含 12 頁、兩份 CSS、主互動 JS、五份規格／說明檔與預覽圖共 21 個檔案。

## 版型重新審核
Hero 採電影片名與雙格膠卷；服務採製作紀律縱向清單；作品採不規則 Masonry / Reel 作品牆；內頁採片名、製作表與後期交付章節；頁尾採片尾字幕與製作名單。版型依 layout-assignment 的 Cinematic Title Reel、Masonry Portfolio 與 Credits Footer 獨立設計，不沿用花藝或建築作品牆。

