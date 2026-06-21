"use client";

import { EyeOff, MessageSquare, Send, ShieldAlert, Star } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import type { MediaSnapshot, StoredComment } from "@/lib/user-activity";

const commentTypes = [
  ["general", "Genel yorum"],
  ["spoiler_free", "Spoilersız"],
  ["spoiler", "Spoilerlı"],
  ["family", "Aileyle izlenir mi?"],
  ["pace", "Sıkıcı mı?"],
  ["ending", "Final tatmin etti mi?"]
] as const;

const reactions = ["😍", "🔥", "😂", "😱", "🤔", "😴", "👏", "❤️"] as const;

export function CommentPanel({ media }: { media: MediaSnapshot }) {
  const [comments, setComments] = useState<StoredComment[]>([]);
  const [body, setBody] = useState("");
  const [type, setType] = useState("spoiler_free");
  const [rating, setRating] = useState(8);
  const [reaction, setReaction] = useState<(typeof reactions)[number]>("😍");
  const [spoiler, setSpoiler] = useState(false);
  const [safeMode, setSafeMode] = useState(true);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let active = true;
    void fetch(`/api/comments?slug=${encodeURIComponent(media.slug)}`)
      .then((response) => response.json())
      .then((data) => {
        if (active) setComments(data.comments ?? []);
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, [media.slug]);

  const visibleComments = useMemo(
    () => (safeMode ? comments.filter((comment) => !comment.spoiler) : comments),
    [comments, safeMode]
  );

  async function submit() {
    setMessage("");
    setLoading(true);
    const response = await fetch("/api/comments", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ media, body, title: reaction, type, rating, spoiler })
    });
    const data = await response.json().catch(() => null);
    setLoading(false);
    if (!response.ok) {
      setMessage(data?.error || "Yorum gönderilemedi.");
      return;
    }
    setMessage("Yorum gönderildi. Admin onayından sonra yayında görünecek.");
    setComments((current) => [
      {
        id: data.id,
        userId: null,
        mediaSlug: media.slug,
        body,
        type,
        title: reaction,
        rating,
        spoiler,
        approved: false,
        likes: 0,
        createdAt: new Date().toISOString()
      },
      ...current
    ]);
    setBody("");
  }

  return (
    <div className="space-y-5">
      <div className="rounded-[20px] border border-black/5 bg-[#F7F7F7] p-4 dark:border-white/10 dark:bg-white/5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-black text-[#111111] dark:text-white">Yorum yap</h3>
            <p className="mt-1 text-xs text-[#555555] dark:text-white/58">Spoilerlı yorumlar güvenli modda gizlenir ve admin onayına gider.</p>
          </div>
          <Button type="button" variant={safeMode ? "default" : "outline"} size="sm" onClick={() => setSafeMode((value) => !value)}>
            <EyeOff className="h-4 w-4" />
            Spoiler Güvenli Mod
          </Button>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {commentTypes.map(([value, label]) => (
            <button
              key={value}
              type="button"
              onClick={() => {
                setType(value);
                setSpoiler(value === "spoiler");
              }}
              className={value === type ? "rounded-full bg-primary px-3 py-1.5 text-xs font-bold text-white" : "rounded-full bg-white px-3 py-1.5 text-xs font-bold text-[#555555] shadow-sm dark:bg-white/8 dark:text-white/70"}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="mr-1 text-xs font-black text-[#555555] dark:text-white/58">Emoji tepki</span>
          {reactions.map((emoji) => (
            <button
              key={emoji}
              type="button"
              onClick={() => setReaction(emoji)}
              className={
                emoji === reaction
                  ? "flex h-9 w-9 items-center justify-center rounded-full bg-primary text-lg shadow-[0_10px_24px_rgba(185,28,28,0.24)]"
                  : "flex h-9 w-9 items-center justify-center rounded-full bg-white text-lg shadow-sm transition hover:-translate-y-0.5 dark:bg-white/8"
              }
            >
              {emoji}
            </button>
          ))}
        </div>

        <div className="mt-4 grid gap-3 md:grid-cols-[1fr_120px]">
          <Textarea
            value={body}
            onChange={(event) => setBody(event.target.value)}
            placeholder="Kısa tepki, detaylı inceleme veya aile uygunluğu yorumu yaz..."
            className="min-h-28 rounded-[16px] bg-white dark:bg-black"
          />
          <div className="grid gap-3">
            <label className="grid gap-1 text-xs font-bold text-[#555555] dark:text-white/58">
              Puan
              <input
                type="number"
                min={1}
                max={10}
                value={rating}
                onChange={(event) => setRating(Number(event.target.value))}
                className="h-11 rounded-[14px] border border-black/10 bg-white px-3 text-sm text-[#111111] dark:border-white/10 dark:bg-black dark:text-white"
              />
            </label>
            <label className="flex items-center gap-2 text-xs font-bold text-[#555555] dark:text-white/58">
              <input type="checkbox" checked={spoiler} onChange={(event) => setSpoiler(event.target.checked)} />
              Spoiler içerir
            </label>
            <Button type="button" onClick={() => void submit()} disabled={loading || body.trim().length < 3}>
              <Send className="h-4 w-4" />
              Gönder
            </Button>
          </div>
        </div>
        {message ? <p className="mt-3 text-sm font-semibold text-primary">{message}</p> : null}
      </div>

      <div className="flex flex-wrap gap-2">
        {["Genel yorumlar", "Spoilersız", "Spoilerlı", "En beğenilenler", "Yeni yorumlar"].map((tab) => (
          <span key={tab} className="rounded-full border border-black/10 px-3 py-1.5 text-xs font-bold text-[#555555] dark:border-white/10 dark:text-white/62">
            {tab}
          </span>
        ))}
      </div>

      <div className="space-y-3">
        {visibleComments.length ? (
          visibleComments.map((comment) => (
            <article key={comment.id} className="rounded-[18px] border border-black/5 bg-white p-4 shadow-[0_10px_28px_rgba(17,17,17,0.05)] dark:border-white/10 dark:bg-black">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs font-bold text-[#555555] dark:text-white/58">
                  <MessageSquare className="h-4 w-4 text-primary" />
                  {comment.title ? <span className="text-base leading-none">{comment.title}</span> : null}
                  <span>{comment.userName || "CineScope üyesi"}</span>
                  <span>{comment.approved ? "Yayında" : "Onay bekliyor"}</span>
                </div>
                <span className="flex items-center gap-1 text-xs font-black text-[#111111] dark:text-white">
                  <Star className="h-4 w-4 fill-gold text-gold" />
                  {comment.rating ?? "-"}
                </span>
              </div>
              {comment.spoiler ? (
                <p className="mt-3 inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-bold text-primary">
                  <ShieldAlert className="h-3.5 w-3.5" />
                  Spoiler içerir
                </p>
              ) : null}
              <p className="mt-3 text-sm leading-6 text-[#555555] dark:text-white/64">{comment.body}</p>
            </article>
          ))
        ) : (
          <div className="rounded-[18px] border border-dashed border-black/12 bg-white p-6 text-sm text-[#555555] dark:border-white/10 dark:bg-black dark:text-white/58">
            Henüz yorum yok. İlk yorumu sen yaz.
          </div>
        )}
      </div>
    </div>
  );
}
