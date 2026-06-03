import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { SignInButton } from "@/features/auth/components/sign-in-button";

export default async function LoginPage() {
  const session = await auth();
  if (session?.user) {
    redirect("/");
  }

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4">
      <h1 className="mb-2 text-3xl font-bold text-white">登入 X Clone</h1>
      <p className="mb-8 text-zinc-400">使用 Google 帳號登入以發文與瀏覽時間軸</p>
      <div className="w-full max-w-sm">
        <SignInButton />
      </div>
    </div>
  );
}
