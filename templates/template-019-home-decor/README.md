# Home Decor 樣板說明文件 (T019)

本樣板為「全職設計視角」專案之第四款代表作，專為室內設計、軟裝配置與家居品牌打造。

---

## 1. 樣板介紹
這是一套以「北歐暖白極簡」為視覺調性，融合高級「雜誌封面 (Magazine Editorial)」版面語彙的作品級形象網站樣板，展現舒適、大氣且充滿生活美感的空間格調。

## 2. 適合產業
- 室內設計公司、空間規劃事務所、軟裝設計工作室。
- 原創家具品牌、燈飾選物店、家居用品零售商。
- 藝術展示空間、私人文創沙龍。

## 3. 版型說明
- **首屏設計**：跨頁雜誌大圖與大字標題首屏 (`minimalist-livingroom-editorial-cover-hero`)。
- **導航樣式**：透明無背景 Navbar + 右側手機極簡 Drawer。
- **視覺特色**：象牙紙張底色、不規則 asymmetric 案例展示、高級大氣留白。

## 4. 12 頁檔案清單
- `index.html`：雜誌封面首頁。
- `about.html`：設計理念與主理設計師團隊。
- `services.html`：空間設計與軟裝配置服務項目。
- `service-detail.html`：特定軟裝諮詢的流程與費用說明。
- `portfolio.html`：完工住宅案場不對稱照片牆。
- `reviews.html`：屋主入住 100 天後的真實回饋。
- `faq.html`：監工費用與收費標準常見問題。
- `booking.html`：預約設計師進行一對一軟裝諮詢。
- `process.html`：丈量施工至驗收進場的六步流程。
- `blog.html`：北歐美學與軟裝佈置專欄。
- `blog-detail.html`：打造呼吸感客廳專題文章。
- `contact.html`：實體展間地址、營業時間與預約地圖。

---

## 5. 客製化修改指引

### 修改品牌名稱與 LOGO
打開 12 個 HTML 檔案，搜尋以下程式碼並替換為您的品牌名稱：
```html
<a href="index.html" class="decor-logo">HOME DECOR</a>
```

### 替換圖片
- 樣板圖片皆引自公開圖庫 Unsplash / Pexels。
- 正式交付客戶前，請至 `assets/img/` 下替換對應圖片，或修改 HTML 中的 `<img>` 的 `src` 屬性。
- 詳細圖片來源及推薦主題請見 [image-sources.md](file:///d:/AI_PROJECTS/Omniscient-Gemini-v35f/templates/template-019-home-decor/assets/img/image-sources.md)。

---

## 生成資訊
本樣板由以下模型輔助產生：
- **Model**: Gemini 3.5 Flash
- **Date**: 2026-05-27
- **Operator**: AI-assisted static template generation
