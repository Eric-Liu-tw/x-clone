# features/user/

應用層使用者資料（與 Auth.js adapter 的 users 集合分開）。

- `models/profile.ts` — AppProfile（username、authId 等）
- `lib/ensure-profile.ts` — 登入後建立/更新 profile
- `lib/get-profile.ts` — 依 username 或 authId 查詢

個人頁路由：`app/profile/[username]/`。
