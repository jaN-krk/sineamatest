"use client";

import { Bookmark, CalendarDays, Clapperboard, Home, UserCircle } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const mobileNav = [
  ["Ana", "/", Home],
  ["Vizyonda", "/vizyonda", Clapperboard],
  ["Yak\u0131nda", "/yakinda", CalendarDays],
  ["Listem", "/favoriler", Bookmark],
  ["Profil", "/profil", UserCircle]
] as const;

export function MobileBottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed inset-x-3 bottom-[calc(env(safe-area-inset-bottom)+12px)] z-[60] grid grid-cols-5 rounded-[24px] border border-black/10 bg-white p-1.5 shadow-[0_20px_55px_rgba(17,17,17,0.24)] lg:hidden">
      {mobileNav.map(([label, href, Icon]) => {
        const active = href === "/" ? pathname === "/" : pathname.startsWith(href);
        return (
          <Link
            key={`${label}-${href}`}
            href={href}
            className={cn(
              "flex min-h-[54px] flex-col items-center justify-center gap-1 rounded-[17px] text-[10px] font-black transition duration-200",
              active ? "bg-primary text-white shadow-[0_10px_24px_rgba(185,28,28,0.25)]" : "text-[#222222] active:bg-[#F1F1F1]"
            )}
          >
            <Icon className="h-5 w-5" />
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
