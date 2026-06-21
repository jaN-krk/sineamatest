"use client";

import { Heart } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export function FavoriteButton({ slug, title }: { slug: string; title: string }) {
  const [active, setActive] = useState(() => {
    if (typeof window === "undefined") return false;
    const current = JSON.parse(localStorage.getItem("cinescope:favorites") || "[]") as string[];
    return current.includes(slug);
  });

  function toggle() {
    const current = JSON.parse(localStorage.getItem("cinescope:favorites") || "[]") as string[];
    const next = current.includes(slug)
      ? current.filter((item) => item !== slug)
      : [...current, slug];
    localStorage.setItem("cinescope:favorites", JSON.stringify(next));
    setActive(next.includes(slug));
  }

  return (
    <Button
      type="button"
      variant={active ? "default" : "outline"}
      onClick={toggle}
      aria-label={`${title} favori durumunu değiştir`}
    >
      <Heart className={active ? "h-4 w-4 fill-current" : "h-4 w-4"} />
      {active ? "Favoride" : "Favoriye Ekle"}
    </Button>
  );
}
