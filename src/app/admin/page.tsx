import Link from "next/link";
import { Clock, Eye, MessageSquareWarning, Plus, Star, TrendingUp, Users, type LucideIcon } from "lucide-react";
import { AdminShell, StatCard } from "@/components/admin-shell";
import { Button } from "@/components/ui/button";
import { getAdminStats } from "@/lib/user-activity";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const data = await getAdminStats();
  const statCards = [
    ["Toplam Film", data.movies],
    ["Toplam Dizi", data.series],
    ["Toplam Kullanıcı", data.users],
    ["Toplam Yorum", data.comments],
    ["Bekleyen Yorum", data.pendingComments],
    ["Bugün Favori", data.favoritesToday],
    ["Sayfa Görüntülenme", data.pageViews],
    ["Toplam İçerik", data.movies + data.series]
  ] as const;

  return (
    <AdminShell title="Dashboard">
      <div className="grid gap-4 md:grid-cols-4">
        {statCards.map(([label, value]) => (
          <StatCard key={label} label={label} value={value.toLocaleString("tr-TR")} />
        ))}
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_330px]">
        <section className="rounded-[20px] border border-black/5 bg-white p-5 shadow-[0_12px_36px_rgba(17,17,17,0.06)] dark:border-white/10 dark:bg-[#101010]">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-[18px] font-black">Gerçek Aktivite Özeti</h2>
              <p className="mt-1 text-xs text-[#555555] dark:text-white/58">PageView, yorum ve favori kayıtlarından hesaplanır.</p>
            </div>
            <TrendingUp className="h-5 w-5 text-primary" />
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            <AdminMetric icon={Eye} label="Görüntülenme" value={data.pageViews} />
            <AdminMetric icon={MessageSquareWarning} label="Onay Bekleyen" value={data.pendingComments} />
            <AdminMetric icon={Star} label="Bugünkü Favori" value={data.favoritesToday} />
          </div>
          <div className="mt-6 h-[220px] rounded-[18px] bg-[#F7F7F7] p-4 dark:bg-white/5">
            <div className="flex h-full items-end gap-3">
              {[data.pageViews, data.comments, data.pendingComments, data.favoritesToday, data.users, data.movies].map((value, index) => (
                <div key={index} className="flex flex-1 flex-col items-center gap-2">
                  <div
                    className="w-full rounded-t-[12px] bg-primary"
                    style={{ height: `${Math.max(8, Math.min(100, value * 12))}%` }}
                  />
                  <span className="text-[10px] font-bold text-[#555555] dark:text-white/58">{["PV", "Yrm", "Ony", "Fav", "Usr", "Film"][index]}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="rounded-[20px] border border-black/5 bg-white p-5 shadow-[0_12px_36px_rgba(17,17,17,0.06)] dark:border-white/10 dark:bg-[#101010]">
          <h2 className="mb-5 text-[18px] font-black">Hızlı İşlemler</h2>
          <div className="grid gap-3">
            {[
              ["Film Ekle", "/admin/icerikler"],
              ["Dizi Ekle", "/admin/icerikler"],
              ["Ticket URL Yönet", "/admin/icerikler"],
              ["Yorum Onayla", "/admin/yorumlar"],
              ["SEO Düzenle", "/admin/seo"],
              ["Site Ayarları", "/admin/ayarlar"]
            ].map(([action, href]) => (
              <Button key={action} asChild className="justify-start">
                <Link href={href}>
                  <Plus className="h-4 w-4" />
                  {action}
                </Link>
              </Button>
            ))}
          </div>
        </section>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1fr_330px]">
        <section className="rounded-[20px] border border-black/5 bg-white p-5 shadow-[0_12px_36px_rgba(17,17,17,0.06)] dark:border-white/10 dark:bg-[#101010]">
          <h2 className="mb-5 text-[18px] font-black">Operasyon Durumu</h2>
          <div className="grid gap-3 md:grid-cols-3">
            <Status label="Yorum moderasyonu" value={data.pendingComments ? "Aksiyon gerekli" : "Temiz"} />
            <Status label="Veri kaynağı" value="TMDb + DB/Fallback" />
            <Status label="Bilet URL" value="Admin formunda yönetilir" />
          </div>
        </section>

        <section className="rounded-[20px] border border-black/5 bg-white p-5 shadow-[0_12px_36px_rgba(17,17,17,0.06)] dark:border-white/10 dark:bg-[#101010]">
          <h2 className="mb-5 text-[18px] font-black">Aktif Kullanıcı Sinyali</h2>
          <div className="flex items-center gap-3 rounded-[16px] bg-[#F7F7F7] p-4 dark:bg-white/5">
            <Users className="h-6 w-6 text-primary" />
            <div>
              <p className="text-sm font-black">{data.users.toLocaleString("tr-TR")} kullanıcı</p>
              <p className="text-xs text-[#555555] dark:text-white/58">Kayıtlı/veri üreten kullanıcılar.</p>
            </div>
          </div>
        </section>
      </div>
    </AdminShell>
  );
}

function AdminMetric({ icon: Icon, label, value }: { icon: LucideIcon; label: string; value: number }) {
  return (
    <div className="rounded-[18px] bg-[#F7F7F7] p-4 dark:bg-white/5">
      <Icon className="h-5 w-5 text-primary" />
      <p className="mt-4 text-[28px] font-black tracking-[-0.04em]">{value.toLocaleString("tr-TR")}</p>
      <p className="text-xs font-bold text-[#555555] dark:text-white/58">{label}</p>
    </div>
  );
}

function Status({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[16px] bg-[#F7F7F7] p-4 dark:bg-white/5">
      <Clock className="h-5 w-5 text-primary" />
      <p className="mt-3 text-xs font-bold text-[#555555] dark:text-white/58">{label}</p>
      <p className="mt-1 text-sm font-black">{value}</p>
    </div>
  );
}
