"use client";

import { useState, useTransition } from "react";
import { useSession } from "next-auth/react";
import { createPost } from "@/features/post/actions/create-post";
import { MediaUploader } from "@/features/media/components/media-uploader";
import { Button } from "@/components/ui/button";
import { Avatar } from "@/components/ui/avatar";
import type { PostMedia, PostDTO } from "@/types/post";

interface PostComposerProps {
  onPosted?: (post: PostDTO) => void;
}

export function PostComposer({ onPosted }: PostComposerProps) {
  const { data: session } = useSession();
  const [content, setContent] = useState("");
  const [media, setMedia] = useState<PostMedia[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  if (!session?.user) {
    return (
      <p className="border-b border-zinc-800 p-4 text-zinc-400">
        請先登入才能發文。
      </p>
    );
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    startTransition(async () => {
      const result = await createPost({ content, media });
      if (result.error) {
        setError(result.error);
        return;
      }
      if (result.data) {
        onPosted?.(result.data);
        setContent("");
        setMedia([]);
      }
    });
  }

  const remaining = 280 - content.length;

  return (
    <form
      onSubmit={handleSubmit}
      className="flex gap-3 border-b border-zinc-800 p-4"
    >
      <Avatar src={session.user.image} alt={session.user.name ?? "You"} />
      <div className="flex-1 space-y-3">
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value.slice(0, 280))}
          placeholder="有什麼新鮮事？"
          rows={3}
          className="w-full resize-none bg-transparent text-lg text-white outline-none placeholder:text-zinc-500"
        />
        <MediaUploader value={media} onChange={setMedia} />
        {error && <p className="text-sm text-red-400">{error}</p>}
        <div className="flex items-center justify-between">
          <span
            className={`text-sm ${remaining < 20 ? "text-amber-400" : "text-zinc-500"}`}
          >
            {remaining}
          </span>
          <Button type="submit" disabled={isPending || !content.trim()}>
            {isPending ? "發佈中…" : "發佈"}
          </Button>
        </div>
      </div>
    </form>
  );
}
