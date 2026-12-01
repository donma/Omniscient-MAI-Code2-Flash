# T002–T005 版型重新審核紀錄

## 審核日期
2026-12-02

## T002 Cyber Security
- 版型：Dashboard / Data 信任型
- Hero：指揮中心分欄、風險儀表與監控指標，不沿用一般科技三卡 Hero。
- 導覽：頂部狀態列與緊湊品牌導覽，手機右側漢堡。
- 服務：六模組資料 Dock，而不是同一套四卡欄位。
- 作品：12 欄案例圖片網格搭配產業與年份標籤；首頁另有風險時間線。
- 內頁：雙欄指標／表格／證據分頁節奏。
- Footer：監控狀態、系統正常與技術識別資訊型頁尾。

## T003 Fashion Boutique
- 版型：Lookbook Gallery 型
- Hero：期刊封面雙欄，左側單色模特兒封面、右側大標與留白。
- 導覽：極簡期刊列與全螢幕式手機覆蓋選單，主選單全部繁體中文。
- 服務：編號系列索引，依輪廓、材質與商品圖呈現，不是商品卡。
- 作品：不對稱垂直 Lookbook 與 columns 圖像牆，會隨寬度流動。
- 內頁：編輯左右分欄、章節 rail 與期刊式長文。
- Footer：時尚期刊資訊欄與發行號底線。

## T004 Fitness Coach
- 版型：Split Trust 專業信任型
- Hero：動態教練雙欄、螢光斜切力量與體能數據，不沿用醫療溫和分割。
- 導覽：頂部教練品牌導覽與預約 CTA，手機右側漢堡。
- 服務：訓練軌道分欄，依 Strength / Condition / Move / Prep 分流。
- 作品：進度故事面板，包含 8—16 週成效與回測數據，不是一般作品卡。
- 內頁：評估基線、週期表、教練原則與回測證據。
- Footer：教練聯絡、時段與訓練辨識頁尾。

## T005 Film Studio
- 版型：Masonry / Portfolio 作品牆
- Hero：電影片名 Reel 雙格膠卷、時碼與紅色片名色。
- 導覽：覆蓋式製作選單，手機右側漢堡。
- 服務：製作紀律縱向清單與五階段製作名單，不是卡片群組。
- 作品：瀑布式作品牆，異比例畫格搭配片名與製作類別。
- 內頁：片名開場、製作表、分鏡／製作／交付章節與字幕節奏。
- Footer：片尾字幕與製作名單式深淺色頁尾。

## 預覽縮圖核對
- 每套都已建立 `assets/img/preview.jpg`。
- 主展示站已建立 `assets/img/previews/template-002.jpg`～`template-005.jpg`。
- 主展示卡片使用 `<img loading="eager" decoding="async" fetchpriority="high">`，縮圖載入不依靠 hover。
- 已移除縮圖 hover 放大效果，確保縮圖直接可見。

## 語意化與互動核對
四套每一頁均包含 header、main、section、article、footer；每頁圖片均有 alt；手機右側漢堡、FAQ 展開與表單假送出均已保留。

## 缺頁核對
固定頁面完整：index、about、services、service-detail、portfolio、reviews、faq、booking、process、blog、blog-detail、contact，共 12 頁。

## 未建立 ZIP
四套均未建立 ZIP 壓縮檔。
