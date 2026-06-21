import Link from "next/link";
import { Bell, ChevronRight, Plus, Search } from "lucide-react";
import { auth } from "@/auth";
import { AdminSidebar } from "@/components/admin-sidebar";
import { Button } from "@/components/ui/button";

export async function AdminShell({ title, children }: { title: string; children: React.ReactNode }) {
  const session = await auth();
  const user = {
    name: session?.user?.name,
    email: session?.user?.email,
    image: session?.user?.image,
    role: session?.user?.role
  };

  return (
    <section className="min-h-screen bg-[#F5F6F8] dark:bg-black">
      <div className="grid min-h-screen gap-0 lg:grid-cols-[248px_minmax(0,1fr)]">
        <AdminSidebar user={user} />

        <main className="min-w-0 p-3 md:p-5">
          <div className="mb-4 flex flex-col gap-3 rounded-[20px] border border-black/6 bg-white p-3 shadow-[0_10px_34px_rgba(17,17,17,0.045)] dark:border-white/10 dark:bg-[#0B0B0B] md:flex-row md:items-center md:justify-between">
            <div className="min-w-0">
              <div className="mb-1.5 flex items-center gap-2 text-[11px] font-bold text-[#777777] dark:text-white/50">
                <Link href="/admin" className="hover:text-primary">
                  Admin
                </Link>
                <ChevronRight className="h-3.5 w-3.5" />
                <span className="truncate text-[#111111] dark:text-white">{title}</span>
              </div>
              <h1 className="text-[24px] font-black tracking-[-0.04em] text-[#111111] md:text-[28px] dark:text-white">{title}</h1>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="relative hidden w-[240px] md:block">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#999999]" />
                <input
                  className="h-10 w-full rounded-[13px] border border-black/8 bg-[#F7F7F7] pl-10 pr-3 text-sm font-semibold outline-none transition focus:border-primary dark:border-white/10 dark:bg-white/5"
                  placeholder="Admin içinde ara"
                />
              </div>
              <Button asChild className="h-10 rounded-[13px]">
                <Link href="/admin/icerikler">
                  <Plus className="h-4 w-4" />
                  Ekle
                </Link>
              </Button>
              <Button asChild size="icon" variant="outline" className="h-10 w-10 rounded-[13px] bg-white">
                <Link href="/admin/yorumlar" aria-label="Bildirimler">
                  <Bell className="h-4 w-4" />
                </Link>
              </Button>
              <Link
                href="/admin/kullanicilar"
                className="flex h-10 items-center gap-2 rounded-[14px] border border-black/8 bg-white px-2 pr-3 dark:border-white/10 dark:bg-white/5"
              >
                <span
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-[#111111] text-xs font-black text-white"
                  style={user.image ? { backgroundImage: `url(${user.image})`, backgroundPosition: "center", backgroundSize: "cover" } : undefined}
                >
                  {user.image ? "" : (user.name || user.email || "A").slice(0, 1).toUpperCase()}
                </span>
                <span className="hidden text-left leading-tight sm:block">
                  <span className="block max-w-[130px] truncate text-xs font-black text-[#111111] dark:text-white">{user.name || "Yönetici"}</span>
                  <span className="block text-[10px] font-bold text-[#777777] dark:text-white/50">{user.role || "admin"}</span>
                </span>
              </Link>
            </div>
          </div>

          {children}
        </main>
      </div>
    </section>
  );
}

export function StatCard({ label, value, trend }: { label: string; value: string | number; trend?: string }) {
  return (
    <div className="rounded-[16px] border border-black/6 bg-white p-3 shadow-[0_8px_24px_rgba(17,17,17,0.045)] transition-colors hover:border-primary/20 dark:border-white/10 dark:bg-[#0B0B0B]">
      <div className="flex items-start justify-between gap-3">
        <p className="text-[10px] font-black uppercase tracking-wide text-[#666666] dark:text-white/54">{label}</p>
        <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-black text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-300">
          {trend || "live"}
        </span>
      </div>
      <p className="mt-2 text-[24px] font-black tracking-[-0.04em] text-[#111111] dark:text-white">{value}</p>
    </div>
  );
}
