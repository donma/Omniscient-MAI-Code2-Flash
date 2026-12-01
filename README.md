# 全職設計視角

> 24 套獨立、完整、可直接交付設計師修改的繁體中文靜態網站樣板庫。

## 專案摘要

「全職設計視角」是一套作品級網站樣板展示與交付平台。不是只下載首頁，而是提供完整 12 頁靜態網站：產業定位、版型節奏、內容架構、互動功能、SEO meta、圖片來源紀錄與 AI Prompt 都可以直接取得。

- 樣板數量：24 套
- 固定頁數：每套 12 頁
- 總頁面數：288 個 HTML
- 深色底：12 套
- 淺色底：12 套
- 主展示站：`index.html`
- 樣板詳情頁：`template-detail.html`
- 樣板資料：`data/templates.json`
- 直接開啟資料：`assets/js/data.js`

## 使用模型

本專案全程使用以下模型與模式完成：

- 主生成與施工模型：MAI Code 2 Flash
- 專案規劃模型：MAI Code 2 Flash
- 版型審核與修正模型：MAI Code 2 Flash
- 完成日期：2026-12-02
- 操作模式：AI-assisted static template generation

本專案以純前端靜態方式建立。正式交付客戶前，仍需人工確認圖片授權、客戶文案、電話、Line、IG、地圖、產品資訊與 SEO 資料。

## 技術架構

允許且使用的技術：

- HTML5
- CSS3
- JavaScript
- Google Fonts CDN
- Unsplash 等公開圖庫示意圖片
- Bootstrap Icons / Font Awesome CDN（依單套需要）

不使用：

- React、Vue、Angular
- npm、Vite、Webpack
- 後端資料庫
- 登入、購物車、會員系統
- Build 流程

所有檔案可直接透過瀏覽器開啟，不需要安裝套件或編譯。

## 如何開啟

### 主展示站

直接開啟專案根目錄：

```text
index.html
```

瀏覽器會讀取：

- 標準資料：`data/templates.json`
- 直接開啟資料：`assets/js/data.js`
- 篩選、搜尋與 Grid / List 切換：`assets/js/gallery.js`

### 樣板詳情

透過 query string 開啟：

```text
template-detail.html?id=template-001
```

### 預覽個別樣板

範例：

```text
templates/template-001-luxury-bar/index.html
templates/template-006-ai-saas/index.html
templates/template-013-beauty-studio/index.html
```

每套都有固定 12 頁：

```text
index.html
about.html
services.html
service-detail.html
portfolio.html
reviews.html
faq.html
booking.html
process.html
blog.html
blog-detail.html
contact.html
```

## 24 套樣板

### 深色底

| 編號 | 樣板 | 主要版型 |
|---|---|---|
| T001 | Luxury Bar | 大圖沉浸式 Hero |
| T002 | Cyber Security | Dashboard / Data 信任型 |
| T003 | Fashion Boutique | Lookbook Gallery 型 |
| T004 | Fitness Coach | Split Trust 專業信任型 |
| T005 | Film Studio | Masonry / Portfolio 作品牆 |
| T006 | AI SaaS | Bento Grid 現代資訊版 |
| T007 | Jazz Club | 影音／氛圍導向 |
| T008 | Premium Car | Product Catalog 商品目錄型 |
| T009 | Night Spa | Fullscreen Visual 沉浸視覺型 |
| T010 | Architecture Dark | Case Study Index 案例索引型 |
| T011 | Music Festival | Event / Campaign 活動型 |
| T012 | Art Gallery | Left Rail Navigation 左側導覽型 |

### 淺色底

| 編號 | 樣板 | 主要版型 |
|---|---|---|
| T013 | Beauty Studio | 左右分割 Split Layout |
| T014 | Family Clinic | Split Trust 專業信任型 |
| T015 | Brunch Cafe | Magazine 雜誌式首頁 |
| T016 | Flower Wedding | Masonry / Portfolio 作品牆 |
| T017 | Organic Grocery | Product Catalog 商品目錄型 |
| T018 | Language School | Pricing-first 方案導向型 |
| T019 | Home Decor | Magazine 雜誌式首頁 |
| T020 | Pet Clinic | Split Trust 專業信任型 |
| T021 | Local Farm | Storytelling 長卷軸 |
| T022 | Bookstore | Knowledge Hub 知識中心型 |
| T023 | Coworking Space | Bento Grid 現代資訊版 |
| T024 | Community Festival | Event / Campaign 活動型 |

## 資料夾結構

```text
index.html
template-detail.html
README.md
assets/
  css/
    gallery.css
  js/
    data.js
    gallery.js
  img/
    previews/
    gallery-preview.jpg
    gallery-og.jpg
data/
  templates.json
  layout-assignment.json
  quality-report.md
templates/
  template-001-luxury-bar/
  template-002-cyber-security/
  ...
  template-024-community-festival/
downloads/
  .gitkeep
```

每套資料夾固定包含：

```text
index.html
about.html
services.html
service-detail.html
portfolio.html
reviews.html
faq.html
booking.html
process.html
blog.html
blog-detail.html
contact.html
template.json
tags.json
prompt.md
README.md
assets/css/style.css
assets/css/responsive.css
assets/js/main.js
assets/img/preview.jpg
assets/img/image-sources.md
```

## 主展示站功能

主展示站提供：

- 瀏覽全部 24 套樣板
- 產業分類篩選
- 深色／淺色背景篩選
- 版型類型篩選
- 名稱、產業、配色、版型與 tags 搜尋
- Grid / List 切換
- 樣板詳情連結
- 預覽網站連結
- 查看 Prompt 連結
- ZIP 待打包狀態
- 12 Pages 標記
- 圖片豐富標記
- 手機版漢堡選單

## 修改資料

正式資料來源：

```text
data/templates.json
```

直接開啟頁面使用：

```text
assets/js/data.js
```

修改 `templates.json` 後，請同步修改 `data.js`，確保筆數、名稱、slug、產業、版型、縮圖與 `promptUrl` 一致。

## 修改個別樣板

### 修改品牌名稱與選單

在各套資料夾的 12 個 HTML 中搜尋品牌名稱與選單文字。選單固定使用繁體中文；若品牌本身為英文專有名詞，可保留品牌名。

### 修改色系與版型

優先修改：

```text
assets/css/style.css
assets/css/responsive.css
```

不要以全域 regex 批次套版，應逐套維護頁面與版型。

### 修改圖片

將授權圖片放入：

```text
assets/img/
```

再更新頁面中的 `<img src>` 與：

```text
assets/img/image-sources.md
```

正式交付前禁止使用來源不明、浮水印、競爭品牌專屬或複製他人網站的圖片。

### 修改聯絡資訊

分別修改：

- Header / Footer 的電話與 Line / IG
- `booking.html` 的預約表單
- `contact.html` 的地址、電話與 Google Map iframe

表單是假的本地互動，不會真的送出資料。

### 修改 SEO

每頁需維持：

- `<title>`
- `<meta name="description">`
- canonical placeholder
- Open Graph title
- Open Graph description
- Open Graph image
- 語意化標籊
- 一個合理的 `h1`
- section 標題
- 圖片 `alt`

實體店可使用 LocalBusiness Schema placeholder；科技、公司與組織可使用 Organization Schema；文章頁使用 Article Schema。

## ZIP 狀態

目前不建立任何 ZIP 檔，所有卡片與詳情頁顯示：

```text
ZIP 待打包
```

按鈕保持 disabled，不連向不存在的檔案。

未來如需打包：

```text
downloads/template-001-luxury-bar.zip
```

再同步將該筆與每套 `template.json` 的 `hasZip` 改為 `true`。

## 截圖與預覽規則

縮圖與驗收截圖使用 Microsoft Edge：

- 截圖前等待至少 1000ms
- 桌機參考：1440 × 2200
- 手機抽查：390 × 1200
- 每套需保留：`assets/img/preview.jpg`
- 主站需保留：`assets/img/previews/template-xxx.jpg`
- 預覽縮圖直接顯示，不依靠 hover
- 不截 loading、不截破圖、不截手機選單錯位

## 品質驗收

專案完成標準：

- [ ] 24 套資料夾存在
- [ ] 每套固定 12 頁，共 288 頁
- [ ] 首頁與子頁版型一致
- [ ] 深色底 12 套、淺色底 12 套
- [ ] 無跨套公版化或版型大幅重複
- [ ] 選單全部為繁體中文且對比清楚
- [ ] 桌機、平板、手機版可讀
- [ ] 手機漢堡選單位於右側或左側且可操作
- [ ] FAQ 展開正常
- [ ] 表單假送出正常
- [ ] 12 頁都有實際內容
- [ ] 無「建置中」「Coming Soon」敷衍文字
- [ ] 有完整 metadata 與 Schema placeholder
- [ ] 有完整 template／tags／prompt／README／image-sources
- [ ] ZIP 按鈕保持待打包
- [ ] 主展示站可搜尋、篩選與切換視圖
- [ ] 圖片來源與授權提示完整

## 最後模型標註

本專案全程使用：

- `MAI Code 2 Flash`

任何後續人工修改不會改變原始生成紀錄；正式交付前請重新檢查圖片授權、文案與對外連結。
