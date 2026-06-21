"use client";

import { X } from "lucide-react";
import { useState } from "react";

export function CookieConsent() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="fixed inset-x-3 bottom-[calc(env(safe-area-inset-bottom)+92px)] z-[80] mx-auto max-w-[980px] rounded-[18px] border border-black/8 bg-white px-4 py-3 text-[#111111] shadow-[0_18px_55px_rgba(17,17,17,0.18)] lg:bottom-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <span className="mt-0.5 rounded-[10px] bg-primary/10 px-2.5 py-1 text-[11px] font-black text-primary">
            &#199;erez
          </span>
          <p className="text-sm leading-6 text-[#444444]">
            Deneyimi iyile&#351;tirmek, tercihleri hat&#305;rlamak ve g&#252;venli oturum sa&#287;lamak i&#231;in
            &#231;erezler kullan&#305;yoruz.
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => setVisible(false)}
            className="h-9 rounded-full bg-[#111111] px-5 text-xs font-black text-white transition hover:bg-primary"
          >
            Kabul et
          </button>
          <button
            type="button"
            onClick={() => setVisible(false)}
            aria-label="\u00c7erez bildirimini kapat"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-black/8 text-[#555555] transition hover:border-primary hover:text-primary"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
