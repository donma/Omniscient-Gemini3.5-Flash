# Luxury Bar 樣板說明文件 (T001)

本樣板為「全職設計視角」專案之首款代表作，專為餐飲甜點與高端夜生活品牌設計。

---

## 1. 樣板介紹
這是一套以「黑金低光源」為視覺主軸的作品級網站樣板，展現高端、神祕且充滿質感的調酒與社交氛圍。

## 2. 適合產業
- 高級酒吧、調酒 Lounge Bar、餐酒館、Speakeasy Bar。
- 精品威士忌、洋酒代理商官方形象站。
- 私人高端招待會所。

## 3. 版型說明
- **首屏設計**：全螢幕沉浸式 Hero (`fullscreen-atmosphere-hero`)，搭配漸層金字體。
- **導航樣式**：懸浮毛玻璃 Top Navbar + 右側手機漢堡 Drawer。
- **視覺特色**：大量細金框線、大理石暗紋背景、文字不對稱排版。

## 4. 12 頁檔案清單
- `index.html`：首頁大廳。
- `about.html`：品牌創立故事與首席調酒師介紹。
- `services.html`：VIP會籍、包場租借與訂製活動說明。
- `service-detail.html`：派對包場餐飲規格詳情。
- `portfolio.html`：調酒與店內角落照片牆。
- `reviews.html`：饕客回饋與媒體報導。
- `faq.html`：低消、開瓶費與 Dress Code 說明。
- `booking.html`：線上桌位預約。
- `process.html`：包場預約與客製酒單對接流程。
- `blog.html`：酒吧生活專欄。
- `blog-detail.html`：調酒調配秘方文章。
- `contact.html`：地理位置、Google 地圖與聯絡資訊。

---

## 5. 客製化修改指引

### 修改品牌名稱與 LOGO
打開 12 個 HTML 檔案，搜尋以下程式碼並替換為您的品牌名稱：
```html
<a href="index.html" class="bar-logo">LUXURY BAR</a>
```

### 替換圖片
- 樣板圖片皆引自公開圖庫 Unsplash / Pexels。
- 正式交付客戶前，請至 `assets/img/` 下替換對應圖片，或修改 HTML 中的 `<img>` 的 `src` 屬性。
- 詳細圖片來源及推薦主題請見 [image-sources.md](file:///d:/AI_PROJECTS/Omniscient-Gemini-v35f/templates/template-001-luxury-bar/assets/img/image-sources.md)。

### 修改社群與聯絡資訊 (Line / IG / 電話)
至頁尾 `<footer>` 及 `contact.html` 修改對應的連結：
```html
<a href="https://instagram.com/yourprofile" class="text-gold"><i class="bi bi-instagram"></i></a>
```

### 修改 Google Map 嵌入碼
在 `contact.html` 中，找到 iframe 標籤，將 `src` 屬性替換為您在 Google 地圖複製的「分享 -> 嵌入地圖」URL：
```html
<iframe src="https://www.google.com/maps/embed?..." ...></iframe>
```

### 修改 SEO 設定
在每個 HTML 頁面的 `<head>` 中修改標題與 Meta Description：
```html
<title>您的店名 | 奢華酒吧與調酒餐酒館</title>
<meta name="description" content="輸入符合您在地店家的搜尋引擎描述...">
```

### ZIP 打包說明
本樣板目前設定為預備下載狀態，尚未進行 ZIP 包裝（`hasZip=false`）。如需提供客戶下載，請壓縮本目錄並放入根目錄的 `downloads/template-001-luxury-bar.zip`。

---

## 生成資訊
本樣板由以下模型輔助產生：
- **Model**: Gemini 3.5 Flash
- **Date**: 2026-05-27
- **Operator**: AI-assisted static template generation
