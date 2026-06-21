"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { signOut } from "next-auth/react";
import { BarChart3, Clapperboard, FileText, Film, LogOut, MessageSquare, Plus, Search, Settings, Tv, Users, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type AdminLink = {
  label: string;
  href: string;
  icon: LucideIcon;
  badge?: string;
};

const mainLinks: AdminLink[] = [
  { label: "Dashboard", href: "/admin", icon: BarChart3 },
  { label: "İçerikler", href: "/admin/icerikler", icon: Clapperboard },
  { label: "Filmler", href: "/admin/icerikler?type=movie", icon: Film },
  { label: "Diziler", href: "/admin/icerikler?type=series", icon: Tv },
  { label: "Yorumlar", href: "/admin/yorumlar", icon: MessageSquare },
  { label: "Kullanıcılar", href: "/admin/kullanicilar", icon: Users }
];

const systemLinks: AdminLink[] = [
  { label: "SEO", href: "/admin/seo", icon: Search },
  { label: "Blog", href: "/admin/seo#blog", icon: FileText },
  { label: "Ayarlar", href: "/admin/ayarlar", icon: Settings }
];

function NavItem({ item }: { item: AdminLink }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [baseHref, queryString] = item.href.split("?");
  const basePath = baseHref.split("#")[0];
  const query = queryString ? new URLSearchParams(queryString) : null;
  const active =
    item.href === "/admin"
      ? pathname === "/admin"
      : query?.has("type")
        ? pathname === basePath && searchParams.get("type") === query.get("type")
        : pathname === basePath && !searchParams.get("type");
  const Icon = item.icon;

  return (
    <Link
      href={item.href}
      className={cn(
        "grid h-10 grid-cols-[30px_1fr_auto] items-center gap-2 rounded-[12px] px-2.5 text-[13px] font-bold transition-colors",
        active
          ? "bg-[#111111] text-white shadow-[0_10px_24px_rgba(17,17,17,0.14)]"
          : "text-[#5A5A5A] hover:bg-[#F1F2F4] hover:text-[#111111] dark:text-white/62 dark:hover:bg-white/8 dark:hover:text-white"
      )}
    >
      <span className={cn("flex h-7 w-7 items-center justify-center rounded-[9px]", active ? "bg-white/12" : "bg-black/[0.04] dark:bg-white/8")}>
        <Icon className="h-3.5 w-3.5" />
      </span>
      <span className="truncate">{item.label}</span>
      {item.badge ? <span className="rounded-full bg-primary px-1.5 py-0.5 text-[10px] text-white">{item.badge}</span> : null}
    </Link>
  );
}

export function AdminSidebar({
  user
}: {
  user: { name?: string | null; email?: string | null; image?: string | null; role?: string | null };
}) {
  return (
    <aside className="flex h-screen min-h-screen flex-col overflow-y-auto border-r border-black/6 bg-white p-4 dark:border-white/10 dark:bg-[#090909] lg:sticky lg:top-0">
      <Link href="/" className="mb-5 flex h-10 items-center px-1 text-[22px] font-black tracking-[-0.05em] text-[#111111] dark:text-white">
        Cine<span className="text-primary">Scope</span>
      </Link>

      <Link
        href="/admin/icerikler"
        className="mb-5 flex h-10 items-center justify-center gap-2 rounded-[12px] bg-primary text-[13px] font-black text-white shadow-[0_12px_26px_rgba(185,28,28,0.22)] transition hover:bg-[#991B1B]"
      >
        <Plus className="h-4 w-4" />
        İçerik Ekle
      </Link>

      <p className="mb-2 px-2 text-[10px] font-black uppercase tracking-wide text-[#999999]">Ana menü</p>
      <nav className="grid gap-1">
        {mainLinks.map((item) => (
          <NavItem key={item.label} item={item} />
        ))}
      </nav>

      <p className="mb-2 mt-6 px-2 text-[10px] font-black uppercase tracking-wide text-[#999999]">Yönetim</p>
      <nav className="grid gap-1">
        {systemLinks.map((item) => (
          <NavItem key={item.label} item={item} />
        ))}
      </nav>

      <div className="mt-auto rounded-[18px] border border-black/6 bg-[#F6F7F9] p-3 dark:border-white/10 dark:bg-white/5">
        <div className="flex items-center gap-3">
          <span
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#111111] text-xs font-black text-white"
            style={user.image ? { backgroundImage: `url(${user.image})`, backgroundPosition: "center", backgroundSize: "cover" } : undefined}
          >
            {user.image ? "" : (user.name || user.email || "A").slice(0, 1).toUpperCase()}
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-black text-[#111111] dark:text-white">{user.name || "Yönetici"}</p>
            <p className="truncate text-[11px] font-semibold text-[#777777] dark:text-white/54">{user.role || "admin"}</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => void signOut({ callbackUrl: "/" })}
          className="mt-3 flex h-9 w-full items-center justify-center gap-2 rounded-[12px] border border-black/8 bg-white text-xs font-black text-[#111111] transition hover:border-primary hover:text-primary dark:border-white/10 dark:bg-black dark:text-white"
        >
          <LogOut className="h-3.5 w-3.5" />
          Çıkış Yap
        </button>
      </div>
    </aside>
  );
}
