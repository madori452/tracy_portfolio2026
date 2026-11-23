# Tracy Portfolio

個人作品集網站（Vue 3 + Vite + Vue Router），依 Figma「2026作品集網站」設計稿實作，支援淺色 / 深色模式與 RWD。

## 開發

```bash
npm install
npm start        # 啟動開發伺服器並自動開啟瀏覽器 http://localhost:5173
npm run dev      # 只啟動開發伺服器（不開瀏覽器）
npm run build    # 輸出到 dist/
```

## 結構

- `src/data/projects.js` — 所有作品內容（首頁卡片 + 作品內頁），新增 / 修改作品只要改這裡
- `src/data/illustrations.js` — 首頁插圖的圖層座標（由 Figma 轉出）
- `src/views/HomeView.vue`、`src/views/ProjectView.vue` — 首頁、作品內頁
- `src/components/` — 導覽列、頁尾、裝置 mockup、插圖元件
- `src/styles/base.css` — 設計 token（顏色、字型）與深色模式變數
- `public/assets/` — 從 Figma 下載的圖片

## 待補

- 履歷表連結指向 `/resume.pdf`，請把 PDF 放到 `public/resume.pdf`
- Claude 作品頁「完整Prompt >」按鈕：在 `projects.js` 的 `promptUrl` 填入連結

## 中英文版

- 導覽列 CH / EN 可切換，選擇會記在 localStorage；第一次造訪依瀏覽器語言決定
- 網址加 `?lang=en`（例如 `https://你的網域/?lang=en`）可直接開英文版，方便寄給海外公司
- 介面文字與首頁內容：`src/i18n/messages.js`（`zh` / `en` 兩組）
- 作品英文內容：`src/data/projects.en.js`（只放文字，版面設定沿用 `projects.js`）
