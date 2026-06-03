# `.env` 變數申請與取得指南

本文件說明 X Clone 專案中 `.env` / `.env.local` 各環境變數的用途，以及要到哪裡申請或如何產生。

> 建議：本機開發使用 `.env.local`（Next.js 慣例），勿將含密鑰的檔案提交到 Git。  
> 範本可參考專案根目錄的 [`.env.example`](./.env.example)。

---

## Auth.js（NextAuth）

### `AUTH_SECRET`

| 項目 | 說明 |
|------|------|
| **用途** | Auth.js 簽署 JWT、加密 session 用的密鑰 |
| **申請** | 不需對外申請，本機自行產生 |
| **取得方式** | 在終端機執行後，將輸出貼到 `.env` |

```bash
openssl rand -base64 32
```

| 項目 | 說明 |
|------|------|
| **官方文件** | [Auth.js Deployment](https://authjs.dev/getting-started/deployment) |

---

### `AUTH_URL`

| 項目 | 說明 |
|------|------|
| **用途** | 應用程式的對外網址，Auth.js 用於 callback 等 |
| **本機** | `http://localhost:3000` |
| **Vercel 部署** | `https://你的專案.vercel.app` 或自訂網域 |

---

## Google OAuth

### `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET`

| 項目 | 說明 |
|------|------|
| **申請網址** | [Google Cloud Console](https://console.cloud.google.com/) |
| **用途** | Google 登入（OAuth 2.0） |

**設定步驟：**

1. 建立或選擇一個 **Project**
2. 左側選單：**APIs & Services** → **Credentials**
3. **Create Credentials** → **OAuth client ID**
4. Application type 選 **Web application**
5. 設定 **Authorized redirect URIs**：
   - 本機：`http://localhost:3000/api/auth/callback/google`
   - 正式：`https://<你的網域>/api/auth/callback/google`
6. 建立後複製 **Client ID**、**Client Secret** 填入 `.env`

---

## MongoDB Atlas

### `MONGODB_URI`

| 項目 | 說明 |
|------|------|
| **申請網址** | [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) |
| **用途** | 雲端 MongoDB 連線字串（Auth adapter + Mongoose 共用） |

**設定步驟：**

1. 註冊並建立 **Cluster**（免費層即可練習）
2. **Database Access**：建立資料庫使用者（記住帳密）
3. **Network Access**：加入 IP 允許清單  
   - 本機 / Vercel 練習常用：`0.0.0.0/0`（允許任意 IP）  
   - 正式環境建議改為較嚴格設定
4. 點 **Connect** → 選 **Drivers** → 複製 `mongodb+srv://...` 連線字串
5. 將 `<password>` 換成實際密碼，資料庫名稱可為 `x-clone`

**範例格式：**

```
mongodb+srv://使用者:密碼@cluster.mongodb.net/x-clone?retryWrites=true&w=majority
```

---

## Pusher（即時時間軸）

### `PUSHER_APP_ID` / `PUSHER_KEY` / `PUSHER_SECRET` / `PUSHER_CLUSTER`

| 項目 | 說明 |
|------|------|
| **申請網址** | [Pusher](https://pusher.com/) |
| **用途** | 伺服器端觸發「新貼文」等即時事件 |

**設定步驟：**

1. 註冊並建立 **Channels** 應用
2. 進入該 App 的 **App Keys** 頁面
3. 對照填入：

| 環境變數 | Pusher 後台欄位 |
|----------|-----------------|
| `PUSHER_APP_ID` | app_id |
| `PUSHER_KEY` | key |
| `PUSHER_SECRET` | secret |
| `PUSHER_CLUSTER` | cluster（例如 `ap1`） |

---

### `NEXT_PUBLIC_PUSHER_KEY` / `NEXT_PUBLIC_PUSHER_CLUSTER`

| 項目 | 說明 |
|------|------|
| **用途** | 瀏覽器端訂閱頻道（會打包進前端，僅放可公開的 key） |
| **取得** | 通常與 `PUSHER_KEY`、`PUSHER_CLUSTER` **相同** |

| 環境變數 | 填入值 |
|----------|--------|
| `NEXT_PUBLIC_PUSHER_KEY` | 同 `PUSHER_KEY` |
| `NEXT_PUBLIC_PUSHER_CLUSTER` | 同 `PUSHER_CLUSTER` |

---

## Cloudinary（圖片 / 影片）

### `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME`

| 項目 | 說明 |
|------|------|
| **申請網址** | [Cloudinary](https://cloudinary.com/) |
| **用途** | 識別你的 Cloudinary 帳號 |
| **取得** | 登入後 **Dashboard** 上的 **Cloud name** |

---

### `NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET`

| 項目 | 說明 |
|------|------|
| **用途** | 前端直傳用的 Upload Preset（建議 **Unsigned**） |
| **取得路徑** | Console → **Settings** → **Upload** → **Upload presets** |

**設定步驟：**

1. 新增 Upload preset
2. **Signing mode** 設為 **Unsigned**（本專案由瀏覽器直傳）
3. 可依需求限制檔案類型、大小
4. 將 **Preset name** 填入 `.env`

---

## 變數總覽

| 變數 | 類型 | 去哪裡取得 |
|------|------|------------|
| `AUTH_SECRET` | 自行產生 | `openssl rand -base64 32` |
| `AUTH_URL` | 自行設定 | 本機 / Vercel 網址 |
| `GOOGLE_CLIENT_ID` | 申請 | Google Cloud Console |
| `GOOGLE_CLIENT_SECRET` | 申請 | Google Cloud Console |
| `MONGODB_URI` | 申請 | MongoDB Atlas |
| `PUSHER_APP_ID` | 申請 | Pusher Dashboard |
| `PUSHER_KEY` | 申請 | Pusher Dashboard |
| `PUSHER_SECRET` | 申請 | Pusher Dashboard |
| `PUSHER_CLUSTER` | 申請 | Pusher Dashboard |
| `NEXT_PUBLIC_PUSHER_KEY` | 同上 | 同 `PUSHER_KEY` |
| `NEXT_PUBLIC_PUSHER_CLUSTER` | 同上 | 同 `PUSHER_CLUSTER` |
| `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME` | 申請 | Cloudinary Dashboard |
| `NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET` | 申請 | Cloudinary Upload presets |

---

## Vercel 部署注意

1. 在 Vercel 專案 **Settings → Environment Variables** 填入上表所有變數
2. `AUTH_URL` 改為正式網域
3. Google OAuth **Authorized redirect URIs** 加入正式 callback：
   `https://<你的網域>/api/auth/callback/google`
4. MongoDB Atlas **Network Access** 需允許 Vercel 連線（或使用 `0.0.0.0/0`）

---

## 相關文件

- [README.md](./README.md) — 安裝與啟動
- [PROJECT.md](./PROJECT.md) — 開發進度
- [.env.example](./.env.example) — 環境變數範本
