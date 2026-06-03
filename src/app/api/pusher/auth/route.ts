import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { getPusherServer } from "@/features/realtime/lib/pusher-server";
import { TIMELINE_CHANNEL } from "@/features/realtime/lib/constants";

export async function POST(request: Request) {
  const session = await auth();
  if (!session?.user) {
    return NextResponse.json({ error: "未授權" }, { status: 401 });
  }

  const body = await request.text();
  const params = new URLSearchParams(body);
  const socketId = params.get("socket_id");
  const channel = params.get("channel_name");

  if (!socketId || !channel) {
    return NextResponse.json({ error: "參數錯誤" }, { status: 400 });
  }

  if (channel !== TIMELINE_CHANNEL) {
    return NextResponse.json({ error: "不允許的頻道" }, { status: 403 });
  }

  try {
    const pusher = getPusherServer();
    const authResponse = pusher.authorizeChannel(socketId, channel);
    return NextResponse.json(authResponse);
  } catch (error) {
    console.error("Pusher auth", error);
    return NextResponse.json({ error: "授權失敗" }, { status: 500 });
  }
}
