import type { IPost } from "@/features/post/models/post";
import type { IAppProfile } from "@/features/user/models/profile";
import type { PostDTO } from "@/types/post";
import type { Types } from "mongoose";

export function serializePost(
  post: IPost & { _id: Types.ObjectId | string },
  author: IAppProfile,
): PostDTO {
  const id =
    typeof post._id === "string" ? post._id : post._id.toString();

  return {
    id,
    content: post.content,
    media: post.media ?? [],
    createdAt: post.createdAt?.toISOString() ?? new Date().toISOString(),
    author: {
      id: author.authId,
      name: author.name ?? author.username,
      username: author.username,
      image: author.image,
    },
  };
}
