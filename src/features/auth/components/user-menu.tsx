import Link from "next/link";
import { auth } from "@/lib/auth";
import { getProfileByAuthId } from "@/features/user/lib/get-profile";
import { Avatar } from "@/components/ui/avatar";
import { SignOutButton } from "@/features/auth/components/sign-out-button";

export async function UserMenu() {
  const session = await auth();
  if (!session?.user) return null;

  const profile = await getProfileByAuthId(session.user.id);

  return (
    <div className="mt-auto flex items-center gap-3 rounded-full p-2 hover:bg-zinc-900">
      <Avatar
        src={session.user.image}
        alt={session.user.name ?? "User"}
        size="sm"
      />
      <div className="min-w-0 flex-1">
        {profile ? (
          <Link href={`/profile/${profile.username}`} className="block truncate">
            <p className="truncate text-sm font-semibold text-white">
              {profile.name ?? profile.username}
            </p>
            <p className="truncate text-xs text-zinc-500">@{profile.username}</p>
          </Link>
        ) : (
          <p className="truncate text-sm text-white">{session.user.name}</p>
        )}
      </div>
      <SignOutButton />
    </div>
  );
}
