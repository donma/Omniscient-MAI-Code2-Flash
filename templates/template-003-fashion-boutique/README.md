# T003 Fashion Boutique

## 樣板定位
「ATELIER N」是一套精品服飾與私人選品網站，版型依 Lookbook Gallery 型設計，重點是不對稱影像、編輯留白、輪廓與季節系列索引。

## 打開方式
直接開啟 `index.html`，12 個頁面可使用相對連結瀏覽，不需安裝套件。

## 固定頁面
- 首頁：index.html
- 品牌故事：about.html
- 系列：services.html
- 系列詳情：service-detail.html
- Lookbook：portfolio.html
- 客戶回饋：reviews.html
- 常見問題：faq.html
- 私人預約：booking.html
- 購物與尺寸流程：process.html
- 選物文章：blog.html
- 文章詳情：blog-detail.html
- 聯絡：contact.html

## 互動
- 手機右側漢堡選單
- FAQ 展開／收合
- 私人選品表單假送出
- 平滑錨點捲動

## 修改重點
主要版面位於 `assets/css/style.css`，RWD 位於 `assets/css/responsive.css`，選單與表單位於 `assets/js/main.js`。

## SEO
每頁包含繁體中文 title、meta description、canonical placeholder、OG 標籤、語意化區塊與 h1/h2。實體旗艦店可使用 ClothingStore LocalBusiness Schema，文章頁包含 Article Schema。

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
- 主展示預覽：`../../assets/img/previews/template-003.jpg`（已建立）
- ZIP 壓縮檔：未建立

檔案總數包含 12 頁、兩份 CSS、主互動 JS、五份規格／說明檔與預覽圖共 21 個檔案。

## 版型重新審核
Hero 採期刊封面雙欄；服務採編號系列索引；作品採不對稱垂直 Lookbook；內頁採左右編輯章節與期刊長文；頁尾採時尚期刊發行號。主選單已統一繁體中文，版型依 layout-assignment 的 Editorial Split、Lookbook 及 Mono Image Strategy 獨立設計，不沿用一般商品目錄或其他作品牆。

