"use client";

import { signIn } from "next-auth/react";
import { Button } from "@/components/ui/button";

export function SignInButton() {
  return (
    <Button
      fullWidth
      onClick={() => signIn("google", { callbackUrl: "/" })}
    >
      使用 Google 登入
    </Button>
  );
}
