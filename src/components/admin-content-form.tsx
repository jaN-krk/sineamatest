"use client";

import { useState, type FormEvent } from "react";
import { Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export function AdminContentForm() {
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setSaving(true);
    const formData = new FormData(event.currentTarget);
    const payload = Object.fromEntries(formData.entries());
    const response = await fetch("/api/admin/content", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });
    const data = await response.json().catch(() => null);
    setSaving(false);
    setMessage(response.ok ? "İçerik oluşturuldu." : data?.error || "İşlem başarısız.");
    if (response.ok) event.currentTarget.reset();
  }

  return (
    <Card className="rounded-[24px] border-black/6 shadow-[0_16px_48px_rgba(17,17,17,0.07)]">
      <CardHeader>
        <CardTitle>Film Ekle</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={submit} className="grid gap-4">
          <Input name="title" placeholder="Başlık" required />
          <Input name="releaseYear" type="number" placeholder="Yayın yılı" required />
          <div className="grid gap-3 md:grid-cols-2">
            <Input name="country" placeholder="Ülke" />
            <Input name="language" placeholder="Dil" />
          </div>
          <Input name="ageRating" placeholder="Yaş sınırı" />
          <Input name="platformInfo" placeholder="Platform bilgisi: Netflix, Prime Video..." />
          <Input name="ticketUrl" placeholder="Bilet URL: Biletinial / Paribu Cineverse linki" />
          <Input name="posterUrl" placeholder="Afiş URL" />
          <Input name="backdropUrl" placeholder="Kapak görseli URL" />
          <Textarea name="shortDescription" placeholder="Kısa açıklama" required />
          <Textarea name="longDescription" placeholder="Uzun açıklama" required />
          <Textarea name="imageLicense" placeholder="Görsel kaynak/lisans bilgisi" />
          {message ? <p className="rounded-[14px] bg-primary/10 px-3 py-2 text-sm font-bold text-primary">{message}</p> : null}
          <Button type="submit" disabled={saving}>
            <Save className="h-4 w-4" />
            {saving ? "Kaydediliyor..." : "Kaydet"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
