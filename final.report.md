# T014–T018 完成報告

## 完成項目總覽
已完成 T014 Family Clinic、T015 Brunch Cafe、T016 Flower Wedding、T017 Organic Grocery、T018 Language School，共 5 套完整樣板。

## 固定頁數與缺頁
每套固定 12 頁，合計 60 頁：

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

最終自動核對結果：缺頁數為 **0**。

## 五套版型與視覺差異
- **T014 Family Clinic**：白藍醫療 Split Trust；左右分割診所首屏、科別流程、照護案例與深藍聯絡頁尾。
- **T015 Brunch Cafe**：奶油明亮 Magazine 雜誌式；刊號封面、菜色編輯牆、餐桌故事與週刊式 footer。
- **T016 Flower Wedding**：米白浪漫 Masonry作品牆；花藝拼貼 Hero、四欄不規則作品牆、季節花材流程與婚禮詢價 footer。
- **T017 Organic Grocery**：淺綠自然 Product Catalog；市場 Hall Hero、類別導覽、四欄商品目錄、產地紀錄與市集地點 footer。
- **T018 Language School**：明亮藍黃 Pricing-first；課程選擇首屏、方案價格票卡、分級階梯、學員進度與報名顧問 footer。

## 資產完整性
每套均包含：
- 獨立 `assets/css/style.css`
- 獨立 `assets/css/responsive.css`
- 独立 `assets/js/main.js`
- `template.json`
- `tags.json`
- `prompt.md`
- `README.md`
- `assets/img/image-sources.md`
- `assets/img/preview.jpg`

## 預覽與縮圖
24 套每套均已產生實際 Microsoft Edge 首頁截圖：
- 模板內 `templates/template-xxx-slug/assets/img/preview.jpg`
- 主展示站 `assets/img/previews/template-xxx.jpg`

Edge 截圖尺寸：**1440 × 2200**；截圖前使用至少 1000ms 顯示穩定時間及外部資源載入時間。預覽為真實首頁畫面，不是只有版面佔位圖或文字海報。

主展示站卡片縮圖使用直接 `<img>` 顯示，不需要 hover；主展示站與詳情頁縮圖都可直接載入。

## 功能與內容核對
- 全部選單使用繁體中文。
- 桌機導覽與手機右側漢堡選單已配置。
- 所有訂購／掛號／詢價頁包含 `data-demo` 假送出表單。
- 所有 FAQ 頁包含可展開的 FAQ `<details>`。
- 所有頁面包含 title、description、canonical placeholder、OG 標記與語意化標題結構。
- 首頁包含 `h1`，子頁同樣包含合理標題與內頁內容。
- 圖片使用公開下載示意圖或本地化圖片，並記錄於各套 `image-sources.md`。

## Schema
- T014 首頁：MedicalClinic Schema
- T015 首頁：Restaurant Schema
- T016 首頁：Florist Schema
- T017 首頁：GroceryStore Schema
- T018 首頁：EducationalOrganization Schema
- 文章內頁：Article Schema placeholder

## 資料同步
`data/templates.json` 筆數為 24 筆；其中 T014–T018 版型與產業資料均已存在並可供主展示站讀取。

## ZIP
本批未建立任何 ZIP；所有套件維持 `hasZip=false` 與 ZIP 後續待打包狀態。

## 使用模型與日期
- Main Generation Model: MAI Code 2 Flash
- Operator: AI-assisted static template generation
- Generated Date: 2026-12-02
