import { NextResponse } from "next/server";
import { getPosts } from "@/features/post/lib/get-posts";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const username = searchParams.get("username") ?? undefined;
  const limitParam = searchParams.get("limit");
  const limit = limitParam ? parseInt(limitParam, 10) : undefined;

  try {
    const posts = await getPosts({
      authorUsername: username,
      limit: Number.isNaN(limit) ? undefined : limit,
    });
    return NextResponse.json({ posts });
  } catch (error) {
    console.error("GET /api/posts", error);
    return NextResponse.json(
      { error: "無法取得貼文" },
      { status: 500 },
    );
  }
}
