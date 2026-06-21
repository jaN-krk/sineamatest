"use client";

import { useState } from "react";
import { ImagePlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function AdminUserImageForm({ userId, initialImage }: { userId: string; initialImage?: string | null }) {
  const [image, setImage] = useState(initialImage ?? "");
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);

  async function save() {
    setSaving(true);
    setMessage("");
    const response = await fetch("/api/admin/users/image", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId, image })
    });
    const data = await response.json().catch(() => null);
    setSaving(false);
    setMessage(response.ok ? "Görsel kaydedildi." : data?.error || "Kaydedilemedi.");
  }

  return (
    <div className="grid gap-2">
      <div className="flex gap-2">
        <Input
          value={image}
          onChange={(event) => setImage(event.target.value)}
          placeholder="Profil görsel URL"
          className="h-10 rounded-[12px]"
        />
        <Button type="button" variant="outline" size="icon" onClick={() => void save()} disabled={saving} aria-label="Görseli kaydet">
          <ImagePlus className="h-4 w-4" />
        </Button>
      </div>
      {message ? <p className="text-xs font-bold text-primary">{message}</p> : null}
    </div>
  );
}
