# features/post/

貼文建立與展示。

- `models/post.ts` — Mongoose Post 模型
- `actions/create-post.ts` — Server Action 建立貼文並觸發 Pusher
- `components/post-card.tsx` — 單則貼文卡片
- `components/post-composer.tsx` — 發文表單（含媒體）
- `lib/get-posts.ts` — 查詢貼文列表
- `lib/serialize-post.ts` — 轉成 PostDTO
