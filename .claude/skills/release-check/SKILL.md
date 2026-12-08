---
name: release-check
description: 作品集網站發布前檢查。push 到 main 前使用（push 會觸發 GitHub Pages 自動部署），或使用者說「發布前檢查」、「準備上線」、「可以 push 了嗎」時使用。檢查建置、中英文同步、素材路徑、大型檔案與除錯殘留，只回報結果，不自動 commit 或 push。
---

# 發布前檢查

這個專案 push 到 `main` 就會由 `.github/workflows/deploy.yml` 自動建置並部署到 GitHub Pages，所以 push 前要先跑過以下檢查。

**只檢查與回報，不要自動修正、commit 或 push。** 發現問題時列出來，由使用者決定要不要修。

## 步驟

依序執行，每一步都要實際跑，不要憑記憶判斷結果。

### 1. 工作區狀態

```bash
git status --short
git log origin/main..HEAD --oneline
```

列出未 commit 的變更與尚未 push 的 commit，讓使用者知道這次會發布哪些內容。

### 2. 建置

```bash
npm run build
```

失敗就停下來，回報錯誤訊息，不用繼續後面的步驟。也留意輸出中的 warning（例如 chunk 過大）。

### 3. 自動檢查腳本

```bash
node .claude/skills/release-check/check.mjs
```

腳本會檢查：

- `src/i18n/messages.js` 的 `zh` 與 `en` key 是否一致
- `src/data/projects.js` 的每個作品在 `projects.en.js` 是否都有英文內容
- 程式碼中引用的 `assets/...` 路徑是否存在於 `public/`
- 超過 5 MB 的檔案（警告）與超過 50 MB 的檔案（錯誤）
- `console.log`、`console.debug`、`debugger` 殘留

`❌` 是必須處理的錯誤，`⚠️` 是提醒。已知 `public/assets/works/omnia-screen-video.mp4` 約 33 MB，會出現在警告中。

### 4. 人工確認項目

以下無法自動檢查，列在回報最後提醒使用者自己確認：

- 在 `npm run preview` 下用中文 `/#/` 與英文 `/#/en` 各看一次首頁與一個作品頁
- 切換淺色 / 深色模式
- 用手機寬度看一次版面
- 履歷 PDF（`src/resume/`）是否為最新版本

## 回報格式

用繁體中文，依下列結構回報：

1. **結論**：一句話說明可以發布、或有哪些問題要先處理
2. **將發布的內容**：未 push 的 commit 與未 commit 的檔案
3. **❌ 必須處理**：建置錯誤與腳本的錯誤
4. **⚠️ 建議處理**：腳本的警告與建置 warning
5. **請自行確認**：第 4 步的人工確認清單
