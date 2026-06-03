# features/media/

Cloudinary 媒體上傳。

- `lib/cloudinary.ts` — 上傳、檔案驗證、環境變數設定
- `components/media-uploader.tsx` — 客戶端直傳 Cloudinary（unsigned preset）

上傳後的 `secure_url` 由發文流程寫入 Post.media。
