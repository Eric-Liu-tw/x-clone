# X Clone

以 Next.js 打造的 X（Twitter）風格練習專案：Google OAuth 登入、MongoDB 儲存、Cloudinary 媒體、Pusher 即時時間軸，部署於 Vercel。

## 技術棧

| 類別 | 技術 |
|------|------|
| 框架 | Next.js (App Router)、TypeScript、Tailwind CSS |
| 認證 | Auth.js (NextAuth v5)、Google OAuth、@auth/mongodb-adapter |
| 資料庫 | MongoDB Atlas、Mongoose |
| 媒體 | Cloudinary（客戶端直傳） |
| 即時 | Pusher |
| 部署 | Vercel |

## 功能 (v1)

- Google 登入 / 登出
- 發文（文字，最多 280 字；可附圖片或影片）
- 首頁時間軸（新貼文經 Pusher 即時出現）
- 個人頁（依 `@username` 顯示該使用者貼文）

## 安裝與啟動

### 1. 複製專案

```bash
git clone <your-repo-url>
cd x-clone
yarn install
```

### 2. 環境變數

```bash
cp .env.example .env.local
```

填寫 `.env.local` 中所有變數：

| 變數 | 說明 |
|------|------|
| `AUTH_SECRET` | `openssl rand -base64 32` 自行產生 |
| `AUTH_URL` | 本機 `http://localhost:3000`；Vercel 改為正式網域 |
| `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` | [Google Cloud Console](https://console.cloud.google.com/) OAuth |
| `MONGODB_URI` | [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) 連線字串 |
| `PUSHER_*` | [Pusher](https://pusher.com/) App Keys |
| `NEXT_PUBLIC_PUSHER_KEY` / `NEXT_PUBLIC_PUSHER_CLUSTER` | 通常與 `PUSHER_KEY`、`PUSHER_CLUSTER` 相同 |
| `NEXT_PUBLIC_CLOUDINARY_*` | [Cloudinary](https://cloudinary.com/) cloud name 與 unsigned upload preset |

### 3. 外部服務設定

#### MongoDB Atlas

1. 建立 Cluster 與 Database User
2. 取得連線字串，填入 `MONGODB_URI`
3. Network Access → 允許 `0.0.0.0/0`（開發/ Vercel 部署）

#### Google OAuth

1. [Google Cloud Console](https://console.cloud.google.com/) 建立 OAuth 2.0 用戶端
2. 授權重新導向 URI：
   - 本地：`http://localhost:3000/api/auth/callback/google`
   - 正式：`https://<your-domain>/api/auth/callback/google`
3. 填入 `GOOGLE_CLIENT_ID`、`GOOGLE_CLIENT_SECRET`

#### Cloudinary

1. 建立 **unsigned** Upload Preset
2. 填入 `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME`、`NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET`

#### Pusher

1. 建立 App，取得 App ID、Key、Secret、Cluster
2. `PUSHER_KEY` 與 `NEXT_PUBLIC_PUSHER_KEY` 通常相同
3. `PUSHER_CLUSTER` 與 `NEXT_PUBLIC_PUSHER_CLUSTER` 相同

### 4. 開發伺服器

```bash
yarn dev
```

瀏覽 http://localhost:3000

## 部署 (Vercel)

1. 將專案推送到 GitHub
2. 在 Vercel Import 專案
3. 於 Project Settings → Environment Variables 填入與 `.env.example` 相同的變數
4. `AUTH_URL` 設為正式網域（例如 `https://your-app.vercel.app`）
5. Google OAuth 重新導向 URI 加入正式網域 callback

### 注意事項

- **MongoDB**：務必使用專案內 Mongoose 全域快取連線，勿在每次請求新建連線。
- **Pusher**：免費方案有連線數與訊息量限制；未設定時發文仍可用，僅無即時更新。
- **Cloudinary**：建議限制 preset 允許的格式與大小；影片轉碼為非同步。

## 專案結構

```
src/
  app/          # 路由與 API
  features/     # auth, post, timeline, media, realtime, user
  components/   # 共用 UI
  lib/          # db, auth, mongodb-client
```

## 未來規劃

- 按讚、轉推、回覆串
- 追蹤 / 粉絲與個人化 Feed
- 搜尋、通知
- 無限捲動與分頁優化

## 授權

MIT（練習專案，請勿用於冒充官方 X/Twitter 服務）
