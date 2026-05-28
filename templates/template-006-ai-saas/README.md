# AI SaaS 樣板說明文件 (T006)

本樣板為「全職設計視角」專案之第二款代表作，專為科技商務與軟體工具品牌打造。

---

## 1. 樣板介紹
這是一套以「Bento Grid (便當格)」為設計核心的科技漸層暗色網站樣板，展現新穎、現代且極具科技感的產品特點與資費方案。

## 2. 適合產業
- 人工智慧應用軟體、SaaS 雲端平台、App 開發新創團隊。
- 科技整合顧問公司、雲端服務代理商。
- 數位轉型工具品牌形象站。

## 3. 版型說明
- **首屏設計**：Bento 介面模擬首屏 (`bento-interactive-interface-hero`)，右側為亮麗的控制面板 Mockup。
- **導航樣式**：懸浮毛玻璃 Top Navbar + 發光 Pill 按鈕。
- **視覺特色**：霓虹紫與青色發光、大圓角玻璃擬物卡片、動態 Bento 格柵。

## 4. 12 頁檔案清單
- `index.html`：Bento 首頁入口。
- `about.html`：品牌創立願景與團隊介紹。
- `services.html`：服務與企業解決方案說明。
- `service-detail.html`：API 串接與安全性說明細節。
- `portfolio.html`：客戶成功導入案例與數據指標。
- `reviews.html`：企業客戶的真實評價口碑。
- `faq.html`：計費方式與安全隱私常見問題。
- `booking.html`：預約一對一線上專屬 Demo 簡報。
- `process.html`：導入評估與部署對接流程。
- `blog.html`：AI 與 SaaS 前沿知識專欄。
- `blog-detail.html`：提高工作效率的專題文章。
- `contact.html`：聯繫全球支援團隊的窗口。

---

## 5. 客製化修改指引

### 修改品牌名稱與 LOGO
打開 12 個 HTML 檔案，搜尋以下程式碼並替換為您的品牌名稱：
```html
<a href="index.html" class="tech-logo">AI SAAS</a>
```

### 替換圖片
- 樣板圖片皆引自公開圖庫 Unsplash / Pexels。
- 正式交付客戶前，請至 `assets/img/` 下替換對應圖片，或修改 HTML 中的 `<img>` 的 `src` 屬性。
- 詳細圖片來源及推薦主題請見 [image-sources.md](file:///d:/AI_PROJECTS/Omniscient-Gemini-v35f/templates/template-006-ai-saas/assets/img/image-sources.md)。

---

## 生成資訊
本樣板由以下模型輔助產生：
- **Model**: Gemini 3.5 Flash
- **Date**: 2026-05-27
- **Operator**: AI-assisted static template generation
