# Beauty Studio 樣板說明文件 (T013)

本樣板為「全職設計視角」專案之第三款代表作，專為美妝美業、醫美沙龍與個人工作室打造。

---

## 1. 樣板介紹
這是一套以「奶茶柔和粉」為視覺底色，搭配精緻「左右分割 (Split Layout)」首屏的作品級網站樣板，散發溫暖、專業且令人放鬆的信任感。

## 2. 適合產業
- 美容沙龍、醫美診所、皮膚管理中心。
- 美甲美睫個人工作室、紋繡美學館。
- SPA 芳療身體護理會館。

## 3. 版型說明
- **首屏設計**：左右分割大圖與文案首屏 (`split-cream-skincare-hero`)。
- **導航樣式**：溫暖毛玻璃 Top Navbar + 右側手機漢堡 Drawer。
- **視覺特色**：奶油色背景、赤陶土色點綴、Before/After 成果展示區塊。

## 4. 12 頁檔案清單
- `index.html`：美業入口首頁。
- `about.html`：美容理念與專業團隊介紹。
- `services.html`：美容、醫美、美睫美甲服務大類。
- `service-detail.html`：特定療程的原理、步驟與價格細節。
- `portfolio.html`：精選顧客護理成果 Before/After 照片牆。
- `reviews.html`：顧客做完療程的文字與評價口碑。
- `faq.html`：術後保養與預約規則常見問題。
- `booking.html`：線上指定美容師與時段預約表單。
- `process.html`：首次肌膚檢測到術後關懷的五步流程。
- `blog.html`：日常護膚技巧與季節保養專欄。
- `blog-detail.html`：解析術後保養細節文章。
- `contact.html`：交通位置、LINE@ 快速預約聯絡窗口。

---

## 5. 客製化修改指引

### 修改品牌名稱與 LOGO
打開 12 個 HTML 檔案，搜尋以下程式碼並替換為您的品牌名稱：
```html
<a href="index.html" class="beauty-logo">BEAUTY STUDIO</a>
```

### 替換圖片
- 樣板圖片皆引自公開圖庫 Unsplash / Pexels。
- 正式交付客戶前，請至 `assets/img/` 下替換對應圖片，或修改 HTML 中的 `<img>` 的 `src` 屬性。
- 詳細圖片來源及推薦主題請見 [image-sources.md](file:///d:/AI_PROJECTS/Omniscient-Gemini-v35f/templates/template-013-beauty-studio/assets/img/image-sources.md)。

---

## 生成資訊
本樣板由以下模型輔助產生：
- **Model**: Gemini 3.5 Flash
- **Date**: 2026-05-27
- **Operator**: AI-assisted static template generation
