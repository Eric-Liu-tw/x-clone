"use client";

import { useEffect } from "react";
import {
  getPusherClient,
  TIMELINE_CHANNEL,
  NEW_POST_EVENT,
} from "@/features/realtime/lib/pusher-client";
import type { PostDTO } from "@/types/post";

export function useTimelineChannel(onNewPost: (post: PostDTO) => void) {
  useEffect(() => {
    if (
      !process.env.NEXT_PUBLIC_PUSHER_KEY ||
      !process.env.NEXT_PUBLIC_PUSHER_CLUSTER
    ) {
      return;
    }

    try {
      const pusher = getPusherClient();
      const channel = pusher.subscribe(TIMELINE_CHANNEL);

      channel.bind(NEW_POST_EVENT, onNewPost);

      return () => {
        channel.unbind(NEW_POST_EVENT, onNewPost);
        pusher.unsubscribe(TIMELINE_CHANNEL);
      };
    } catch {
      return undefined;
    }
  }, [onNewPost]);
}
