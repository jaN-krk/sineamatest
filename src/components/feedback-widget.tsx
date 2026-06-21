"use client";

import { Info, Send, X } from "lucide-react";
import { useState } from "react";

export function FeedbackWidget() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");

  async function submit() {
    if (!message.trim()) {
      setStatus("Mesaj yazman gerekiyor.");
      return;
    }
    setStatus("Gönderiliyor...");
    const response = await fetch("/api/feedback", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: "site_feedback",
        title: "CineScope şikayet ve öneri",
        message,
        email,
        page: window.location.href
      })
    });
    const data = await response.json().catch(() => null);
    if (!response.ok || !data?.mailto) {
      setStatus("Kaydedilemedi. Lütfen tekrar dene.");
      return;
    }
    window.location.href = data.mailto;
    setMessage("");
    setStatus("Kaydedildi, e-posta taslağı açıldı.");
  }

  return (
    <div className="feedback-widget fixed bottom-28 right-4 z-[70] md:bottom-6">
      {open ? (
        <div className="mb-3 w-[min(360px,calc(100vw-32px))] rounded-[24px] border border-black/8 bg-white p-4 shadow-[0_24px_70px_rgba(17,17,17,0.22)] dark:border-white/10 dark:bg-[#0B0B0B]">
          <div className="mb-3 flex items-start justify-between gap-3">
            <div>
              <p className="text-[11px] font-black uppercase tracking-wide text-primary">Şikayet ve öneri</p>
              <h2 className="mt-1 text-lg font-black text-[#111111] dark:text-white">Bize hızlı not bırak</h2>
            </div>
            <button type="button" onClick={() => setOpen(false)} className="rounded-full p-2 text-[#555555] transition hover:bg-[#F3F3F3] dark:text-white/62 dark:hover:bg-white/8">
              <X className="h-4 w-4" />
            </button>
          </div>
          <input
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            type="email"
            placeholder="E-posta (opsiyonel)"
            className="mb-2 h-11 w-full rounded-[14px] border border-black/8 bg-[#F7F7F7] px-3 text-sm outline-none focus:border-primary dark:border-white/10 dark:bg-white/5"
          />
          <textarea
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="Eksik, hata, sinema şikayeti veya fikir yaz."
            className="min-h-[112px] w-full resize-none rounded-[14px] border border-black/8 bg-[#F7F7F7] p-3 text-sm outline-none focus:border-primary dark:border-white/10 dark:bg-white/5"
          />
          <button type="button" onClick={submit} className="mt-3 flex h-11 w-full items-center justify-center gap-2 rounded-[14px] bg-primary text-sm font-black text-white transition hover:bg-[#111111]">
            <Send className="h-4 w-4" />
            Gönder
          </button>
          {status ? <p className="mt-2 text-xs font-semibold text-[#555555] dark:text-white/58">{status}</p> : null}
        </div>
      ) : null}
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label="Şikayet ve öneri"
        className="ml-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary text-white shadow-[0_18px_45px_rgba(185,28,28,0.38)] ring-4 ring-white transition hover:scale-105 dark:ring-black"
      >
        <Info className="h-6 w-6" />
      </button>
    </div>
  );
}
