"use client";

import { useCallback, useState } from "react";
import { PostCard } from "@/features/post/components/post-card";
import { PostComposer } from "@/features/post/components/post-composer";
import { useTimelineChannel } from "@/features/realtime/hooks/use-timeline-channel";
import type { PostDTO } from "@/types/post";

interface FeedProps {
  initialPosts: PostDTO[];
}

export function Feed({ initialPosts }: FeedProps) {
  const [posts, setPosts] = useState<PostDTO[]>(initialPosts);

  const prependPost = useCallback((post: PostDTO) => {
    setPosts((current) => {
      if (current.some((p) => p.id === post.id)) return current;
      return [post, ...current];
    });
  }, []);

  useTimelineChannel(prependPost);

  return (
    <>
      <header className="sticky top-0 z-10 border-b border-zinc-800 bg-black/80 px-4 py-3 backdrop-blur">
        <h1 className="text-xl font-bold text-white">首頁</h1>
      </header>
      <PostComposer onPosted={prependPost} />
      {posts.length === 0 ? (
        <p className="p-8 text-center text-zinc-500">尚無貼文，成為第一個發文的人吧！</p>
      ) : (
        posts.map((post) => <PostCard key={post.id} post={post} />)
      )}
    </>
  );
}
