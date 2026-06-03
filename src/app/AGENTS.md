# src/app/

Next.js App Router 路由層，負責 URL 對應與頁面組合，業務邏輯應委派至 `features/`。

## 路由

| 路徑 | 說明 |
|------|------|
| `page.tsx` | 首頁時間軸 |
| `login/page.tsx` | Google 登入頁 |
| `profile/[username]/page.tsx` | 使用者個人頁 |

## API

| 路徑 | 說明 |
|------|------|
| `api/auth/[...nextauth]/route.ts` | Auth.js 處理器 |
| `api/posts/route.ts` | GET 貼文列表 |
| `api/pusher/auth/route.ts` | Pusher 頻道授權（私有頻道擴充用） |
