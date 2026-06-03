# X Clone — 開發進度

> 本檔案記錄目前實作狀態，供本地維護使用。

## 已完成 (v1)

- [x] Next.js App Router + TypeScript + Tailwind 專案骨架
- [x] 功能切片資料夾與各層 `AGENTS.md`
- [x] Mongoose 全域快取連線 (`src/lib/db.ts`)
- [x] MongoDB Adapter + Google OAuth (`src/lib/auth.ts`)
- [x] AppProfile 使用者模型與登入後自動建立 username
- [x] 發文（文字 + 媒體，280 字限制）
- [x] Cloudinary 客戶端直傳（unsigned upload preset）
- [x] 首頁時間軸 + Pusher 即時新貼文
- [x] 個人頁 `/profile/[username]`
- [x] `.env.example`、`README.md`

## 進行中

- 無

## 待辦 / 未來

- [ ] 按讚、轉推、回覆
- [ ] 追蹤 / 粉絲與個人化時間軸
- [ ] 搜尋與通知
- [ ] 無限捲動分頁
- [ ] Pusher 私有頻道完整授權流程（目前 timeline 為公開頻道）

## 技術備註

### Vercel + MongoDB

- 必須使用 `src/lib/db.ts` 的全域快取，避免 serverless 連線數爆炸。
- Atlas Network Access 需允許 `0.0.0.0/0`（或 Vercel IP 範圍）。

### Auth.js + 雙資料層

- `@auth/mongodb-adapter` 使用 `mongodb-client.ts`（官方 driver）。
- 業務資料（Post、AppProfile）使用 Mongoose。
- Session 策略：`jwt`（減少 serverless 對 sessions 集合的讀寫）。

### Pusher

- 新貼文事件：`timeline` 頻道、`new-post` 事件。
- 環境變數未設定時，發文仍成功，僅無即時推送。

### Cloudinary

- 建議使用 **unsigned upload preset**，由瀏覽器直傳。
- 影片轉碼可能非同步，大檔需注意免費額度。

### 安全

- 發文需登入（Server Action 內 `auth()` 檢查）。
- 輸入以 Zod 驗證；貼文內容以 React 文字節點渲染（避免 raw HTML）。

## 本地啟動檢查清單

1. 複製 `.env.example` → `.env.local` 並填寫所有變數
2. `yarn install`
3. `yarn dev`
4. 開啟 http://localhost:3000 ，至 `/login` 使用 Google 登入
