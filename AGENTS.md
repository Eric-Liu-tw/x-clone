# 專案根目錄

本目錄為 X Clone 練習專案根層。

## 子目錄說明

| 路徑 | 用途 |
|------|------|
| `src/` | 所有應用程式原始碼（App Router、功能模組、共用元件） |
| `public/` | 靜態資源（favicon 等） |
| `PROJECT.md` | 開發進度紀錄（給維護者閱讀） |
| `README.md` | GitHub 說明：安裝、環境變數、部署 |
| `.env.example` | 環境變數範本 |

## 架構原則

- **功能切片**：業務邏輯放在 `src/features/<feature>/`，路由在 `src/app/`。
- **每層 AGENTS.md**：說明該層子資料夾用途，供 Cursor 理解專案結構。
