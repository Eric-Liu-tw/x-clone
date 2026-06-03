import Link from "next/link";
import { Avatar } from "@/components/ui/avatar";
import type { PostDTO } from "@/types/post";

function formatTime(iso: string) {
  const date = new Date(iso);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMin = Math.floor(diffMs / 60000);
  if (diffMin < 1) return "剛剛";
  if (diffMin < 60) return `${diffMin} 分鐘`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr} 小時`;
  return date.toLocaleDateString("zh-TW");
}

export function PostCard({ post }: { post: PostDTO }) {
  return (
    <article className="flex gap-3 border-b border-zinc-800 px-4 py-4 hover:bg-zinc-950/50">
      <Link href={`/profile/${post.author.username}`}>
        <Avatar src={post.author.image} alt={post.author.name} />
      </Link>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-1 text-sm">
          <Link
            href={`/profile/${post.author.username}`}
            className="font-bold text-white hover:underline"
          >
            {post.author.name}
          </Link>
          <span className="text-zinc-500">@{post.author.username}</span>
          <span className="text-zinc-500">·</span>
          <time className="text-zinc-500" dateTime={post.createdAt}>
            {formatTime(post.createdAt)}
          </time>
        </div>
        <p className="mt-1 whitespace-pre-wrap break-words text-white">
          {post.content}
        </p>
        {post.media.length > 0 && (
          <div className="mt-3 grid gap-2 overflow-hidden rounded-2xl border border-zinc-800">
            {post.media.map((item) =>
              item.type === "video" ? (
                <video
                  key={item.url}
                  src={item.url}
                  controls
                  className="max-h-96 w-full object-cover"
                />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  key={item.url}
                  src={item.url}
                  alt=""
                  className="max-h-96 w-full object-cover"
                />
              ),
            )}
          </div>
        )}
      </div>
    </article>
  );
}
