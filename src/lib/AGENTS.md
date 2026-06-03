# src/lib/

全域基礎設施，被多個 feature 引用。

| 檔案 | 用途 |
|------|------|
| `auth.ts` | Auth.js 設定（Google、MongoDB Adapter、JWT session） |
| `db.ts` | Mongoose 連線（Vercel serverless 全域快取） |
| `mongodb-client.ts` | `getMongoClientPromise()` — 供 @auth/mongodb-adapter（無 MONGODB_URI 時為 null） |

注意：Adapter 用 MongoClient，App 資料模型用 Mongoose，共用 `MONGODB_URI`。
