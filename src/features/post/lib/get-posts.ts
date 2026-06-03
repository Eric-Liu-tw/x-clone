import { connectDB } from "@/lib/db";
import { Post, type IPost } from "@/features/post/models/post";
import { AppProfile } from "@/features/user/models/profile";
import { serializePost } from "@/features/post/lib/serialize-post";
import type { PostDTO } from "@/types/post";
import type { Types } from "mongoose";

export async function getPosts(options?: {
  authorUsername?: string;
  limit?: number;
}): Promise<PostDTO[]> {
  await connectDB();

  const limit = options?.limit ?? 50;
  let authorId: string | undefined;

  if (options?.authorUsername) {
    const profile = await AppProfile.findOne({
      username: options.authorUsername,
    }).lean();
    if (!profile) return [];
    authorId = profile.authId;
  }

  const query = authorId ? { authorId } : {};
  const posts = await Post.find(query)
    .sort({ createdAt: -1 })
    .limit(limit)
    .lean();

  if (posts.length === 0) return [];

  const authorIds = [...new Set(posts.map((p) => p.authorId))];
  const profiles = await AppProfile.find({
    authId: { $in: authorIds },
  }).lean();

  const profileMap = new Map(profiles.map((p) => [p.authId, p]));

  return posts
    .map((post) => {
      const author = profileMap.get(post.authorId);
      if (!author) return null;
      return serializePost(
        { ...post, _id: post._id as Types.ObjectId } as IPost & {
          _id: Types.ObjectId;
        },
        author,
      );
    })
    .filter((p): p is PostDTO => p !== null);
}
