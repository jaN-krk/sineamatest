"use client";

import Image from "next/image";
import { ImagePlus } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function ProfileImageForm({
  initialImage,
  name
}: {
  initialImage?: string | null;
  name?: string | null;
}) {
  const router = useRouter();
  const [image, setImage] = useState(initialImage ?? "");
  const [preview, setPreview] = useState(initialImage ?? "");
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);
  const initial = (name || "U").slice(0, 1).toUpperCase();

  async function save() {
    setSaving(true);
    setMessage("");
    const response = await fetch("/api/me/profile-image", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ image })
    });
    const data = (await response.json().catch(() => null)) as { error?: string; user?: { image?: string | null } } | null;
    setSaving(false);

    if (!response.ok) {
      setMessage(data?.error || "Gorsel kaydedilemedi.");
      return;
    }

    setPreview(data?.user?.image ?? "");
    setMessage("Profil gorseli kaydedildi.");
    router.refresh();
  }

  return (
    <div className="rounded-[26px] border border-black/6 bg-white p-5 shadow-[0_18px_55px_rgba(17,17,17,0.07)] dark:border-white/10 dark:bg-[#0B0B0B]">
      <div className="flex items-center gap-4">
        <div className="relative flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-[24px] bg-[#111111] text-3xl font-black text-white shadow-[0_18px_42px_rgba(17,17,17,0.18)]">
          {preview ? <Image src={preview} alt="Profil gorseli" fill sizes="80px" className="object-cover" /> : initial}
        </div>
        <div>
          <h3 className="text-lg font-black tracking-[-0.03em] text-[#111111] dark:text-white">Profil resmi</h3>
          <p className="mt-1 text-sm leading-6 text-[#555555] dark:text-white/62">
            JPG, PNG veya web gorsel URL&apos;si ekle. Kaydedince profil kartinda gorunur.
          </p>
        </div>
      </div>

      <div className="mt-4 grid gap-2 sm:grid-cols-[1fr_auto]">
        <Input
          value={image}
          onChange={(event) => setImage(event.target.value)}
          placeholder="https://..."
          className="h-12 rounded-2xl border-black/10 bg-[#F7F7F7] text-[#111111] placeholder:text-[#777777]"
        />
        <Button type="button" onClick={() => void save()} disabled={saving} className="h-12 rounded-2xl px-5 font-black">
          <ImagePlus className="h-4 w-4" />
          Kaydet
        </Button>
      </div>
      {message ? <p className="mt-3 text-xs font-bold text-primary">{message}</p> : null}
    </div>
  );
}
