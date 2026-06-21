"use client";

import { useEffect } from "react";
import type { MediaSnapshot } from "@/lib/user-activity";

export function TrackPageView({ path, media }: { path: string; media: MediaSnapshot }) {
  useEffect(() => {
    void fetch("/api/page-view", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ path, media })
    }).catch(() => undefined);
  }, [path, media]);

  return null;
}
