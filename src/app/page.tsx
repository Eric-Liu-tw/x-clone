import { getPosts } from "@/features/post/lib/get-posts";
import { Feed } from "@/features/timeline/components/feed";
import type { PostDTO } from "@/types/post";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  let initialPosts: PostDTO[] = [];
  try {
    initialPosts = await getPosts();
  } catch {
    initialPosts = [];
  }

  return <Feed initialPosts={initialPosts} />;
}
