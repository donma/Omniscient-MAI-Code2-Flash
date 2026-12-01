# 品質驗收報告｜T022—T024

## 完成範圍
- T022｜間章書店｜Knowledge Hub 知識中心型
- T023｜位界共享工作空間｜Bento Grid 現代資訊型
- T024｜邑日市集｜Event / Campaign 活動型

## 固定規格
- 每套固定 12 頁
- 繁體中文選單與手機右側漢堡選單
- 桌機、平板與手機 RWD
- FAQ 原生互動與表單假送出互動
- 每頁 title、description、canonical、OG、H1/H2 與圖片 alt
- JSON-LD Schema placeholder
- 不建立 ZIP
- 圖片來源記錄於各模板 assets/img/image-sources.md

## 完成頁面
- index.html
- about.html
- services.html
- service-detail.html
- portfolio.html
- reviews.html
- faq.html
- booking.html
- process.html
- blog.html
- blog-detail.html
- contact.html

## 版型差異
- T022 以分類書架、閱讀主題、讀者社群與活動議題為核心。
- T023 以白灰 Bento、會議室、專注區與會員方案模組為核心。
- T024 以社區地圖、活動時程、攤位與社區名單為核心。

## 瀏覽器與版型驗收
- 已於 1440px 桌機與 390px 手機尺寸實際開啟三套首頁。
- 已確認三套使用獨立首頁 Hero、獨立內頁封面、獨立內容模組與獨立 footer 節奏。
- 已確認手機漢堡選單可從右側展開、選單文字可讀。
- 已確認樣板庫縮圖以 `<img>` 直接顯示，不依賴 hover 動畫。
- 已確認三套各自的 `preview.jpg` 與主展示站 `assets/img/previews/template-0xx.jpg` 均存在。
- 圖片/視覺素材密度：T022 30 個 `<img>`，T023 25 個，T024 25 個。

## 圖片授權提醒
圖片僅作設計示意；正式交付前請替換為客戶自有或已授權圖片，並保留來源紀錄與授權驗證。

---

# 品質驗收補充｜T002—T005

## 完成範圍
- T002｜NODEGUARD 影衛資安｜Dashboard / Data 信任型
- T003｜ATELIER N 精品服飾｜Lookbook Gallery 型
- T004｜FORGE 個人化體能工作室｜Split Trust 專業信任型
- T005｜FRAME / 07 影像製作｜Masonry / Portfolio 作品牆

## 檔案存在驗證
四套均已建立固定 12 頁：`index.html`、`about.html`、`services.html`、`service-detail.html`、`portfolio.html`、`reviews.html`、`faq.html`、`booking.html`、`process.html`、`blog.html`、`blog-detail.html`、`contact.html`。

每套均已建立：
- `assets/css/style.css`
- `assets/css/responsive.css`
- `assets/js/main.js`
- `template.json`
- `tags.json`
- `prompt.md`
- `README.md`
- `assets/img/image-sources.md`
- 樣板預覽 `assets/img/preview.jpg`
- 主展示預覽 `assets/img/previews/template-002.jpg`～`template-005.jpg`

預期檔案數：每套 21 個檔案（含預覽圖）；ZIP 壓縮檔未建立。

## 版型差異核對
- T002 使用監控數據、風險儀表、資料 Dock 與案例時間線。
- T003 使用單色時尚封面、不對稱 Lookbook 與系列索引。
- T004 使用動態力量雙欄、進度證明、訓練軌道與教練權威。
- T005 使用電影片段、作品 Masonry、製作名單與片尾字幕頁尾。

## 交付互動與 SEO
四套均包含手機右側漢堡選單、FAQ 展開、表單假送出、完整繁體中文選單、title／description／canonical／OG／H1／H2／圖片 alt，以及語意化 header、main、section、article、footer。文章詳情頁含 Article Schema；科技與實體服務頁面依產業包含 Organization 或 LocalBusiness Schema placeholder。

---

# 全盤版型差異與縮圖規格
- 主展示站縮圖採直接載入，不依靠滑鼠 hover 顯示。
- 24 套不得只換色／文案／圖片，需依指定 Hero、Navigation、Content Rhythm 與 Image Strategy 獨立設計。
- 首頁、服務排列、作品或商品排列、內頁節奏與 footer 都納入版型差異核對。

# T002–T005 重新審核最終結果
- 四套固定頁面與規格檔案均通過最終存在檔案審核。
- 本地預覽與主展示預覽均已建立，主展示使用 eager 直接載入且無 hover 放大。
- Unsplash 圖片來源：每套所記錄來源與每個 HTML 實際使用的圖片皆已逐一檢查；目前無 404／破圖連結。
- 未建立任何 ZIP 壓縮檔。
- 重新審核詳細紀錄：`data/t002-t005-layout-revision.md`。

