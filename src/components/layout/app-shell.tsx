import Link from "next/link";
import { ReactNode } from "react";

interface AppShellProps {
  children: ReactNode;
  sidebar?: ReactNode;
}

export function AppShell({ children, sidebar }: AppShellProps) {
  return (
    <div className="mx-auto flex min-h-screen max-w-6xl">
      <aside className="hidden w-64 shrink-0 flex-col gap-2 border-r border-zinc-800 p-4 md:flex">
        <Link href="/" className="mb-6 text-2xl font-bold text-white">
          X Clone
        </Link>
        <nav className="flex flex-col gap-1 text-lg">
          <Link
            href="/"
            className="rounded-full px-4 py-3 font-medium text-white hover:bg-zinc-800"
          >
            首頁
          </Link>
          <Link
            href="/login"
            className="rounded-full px-4 py-3 font-medium text-white hover:bg-zinc-800"
          >
            登入
          </Link>
        </nav>
        {sidebar}
      </aside>
      <main className="flex-1 border-x border-zinc-800">{children}</main>
      <aside className="hidden w-80 shrink-0 p-4 lg:block">
        <div className="rounded-2xl bg-zinc-900 p-4">
          <h2 className="text-xl font-bold text-white">關於</h2>
          <p className="mt-2 text-sm text-zinc-400">
            Next.js 練習專案：Google OAuth、MongoDB、Cloudinary、Pusher 即時時間軸。
          </p>
        </div>
      </aside>
    </div>
  );
}
