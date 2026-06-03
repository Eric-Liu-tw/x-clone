import { notFound } from "next/navigation";
import Link from "next/link";
import { getProfileByUsername } from "@/features/user/lib/get-profile";
import { getPosts } from "@/features/post/lib/get-posts";
import { PostCard } from "@/features/post/components/post-card";
import { Avatar } from "@/components/ui/avatar";

export const dynamic = "force-dynamic";

interface ProfilePageProps {
  params: Promise<{ username: string }>;
}

export default async function ProfilePage({ params }: ProfilePageProps) {
  const { username } = await params;
  const profile = await getProfileByUsername(username);

  if (!profile) {
    notFound();
  }

  const posts = await getPosts({ authorUsername: username });

  return (
    <>
      <header className="border-b border-zinc-800 px-4 py-3">
        <Link href="/" className="text-sm text-zinc-500 hover:text-white">
          ← 返回
        </Link>
        <h1 className="mt-2 text-xl font-bold text-white">@{profile.username}</h1>
      </header>
      <div className="border-b border-zinc-800 p-4">
        <div className="flex items-end gap-4">
          <Avatar
            src={profile.image}
            alt={profile.name ?? profile.username}
            size="lg"
          />
          <div>
            <h2 className="text-xl font-bold text-white">
              {profile.name ?? profile.username}
            </h2>
            <p className="text-zinc-500">@{profile.username}</p>
          </div>
        </div>
        <p className="mt-4 text-sm text-zinc-400">{posts.length} 則貼文</p>
      </div>
      {posts.length === 0 ? (
        <p className="p-8 text-center text-zinc-500">尚無貼文</p>
      ) : (
        posts.map((post) => <PostCard key={post.id} post={post} />)
      )}
    </>
  );
}
