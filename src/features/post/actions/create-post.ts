"use server";

import { z } from "zod";
import { auth } from "@/lib/auth";
import { connectDB } from "@/lib/db";
import { Post } from "@/features/post/models/post";
import { AppProfile } from "@/features/user/models/profile";
import { serializePost } from "@/features/post/lib/serialize-post";
import {
  getPusherServer,
  TIMELINE_CHANNEL,
  NEW_POST_EVENT,
} from "@/features/realtime/lib/pusher-server";
import { ensureAppProfile } from "@/features/user/lib/ensure-profile";

const mediaSchema = z.object({
  url: z.string().url(),
  type: z.enum(["image", "video"]),
});

const createPostSchema = z.object({
  content: z.string().min(1).max(280),
  media: z.array(mediaSchema).max(4).optional(),
});

export async function createPost(input: {
  content: string;
  media?: { url: string; type: "image" | "video" }[];
}) {
  const session = await auth();
  if (!session?.user?.id) {
    return { error: "請先登入" };
  }

  const parsed = createPostSchema.safeParse(input);
  if (!parsed.success) {
    return { error: parsed.error.issues[0]?.message ?? "資料格式錯誤" };
  }

  await connectDB();

  await ensureAppProfile({
    id: session.user.id,
    email: session.user.email,
    name: session.user.name,
    image: session.user.image,
  });

  const profile = await AppProfile.findOne({ authId: session.user.id });
  if (!profile) {
    return { error: "找不到使用者資料" };
  }

  const post = await Post.create({
    authorId: session.user.id,
    content: parsed.data.content.trim(),
    media: parsed.data.media ?? [],
  });

  const postDto = serializePost(post, profile.toObject());

  try {
    getPusherServer().trigger(TIMELINE_CHANNEL, NEW_POST_EVENT, postDto);
  } catch {
    // Pusher 未設定時仍允許發文成功
  }

  return { data: postDto };
}
