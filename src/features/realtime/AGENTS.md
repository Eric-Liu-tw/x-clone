# features/realtime/

Pusher 即時時間軸。

- `lib/constants.ts` — 頻道與事件名稱
- `lib/pusher-server.ts` — 伺服器端觸發事件
- `lib/pusher-client.ts` — 瀏覽器訂閱
- `hooks/use-timeline-channel.ts` — 訂閱 `timeline` 頻道的 `new-post` 事件

新貼文由 `create-post` action 觸發廣播。
