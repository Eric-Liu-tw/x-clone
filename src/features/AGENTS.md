# src/features/

功能切片目錄，每個子資料夾對應一項業務能力，內含該功能的元件、actions、models、lib。

## 子模組

| 資料夾 | 功能 |
|--------|------|
| `auth/` | Google OAuth 登入、Session、登入/登出 UI |
| `post/` | 發文、貼文模型、PostCard、PostComposer |
| `timeline/` | 首頁 Feed 與即時訂閱整合 |
| `media/` | Cloudinary 上傳與媒體驗證 |
| `realtime/` | Pusher server/client 與 timeline hook |
| `user/` | AppProfile 模型與個人資料查詢 |
