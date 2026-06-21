import Image from "next/image";
import { redirect } from "next/navigation";
import { Award, Film, Heart, ListChecks, LogOut, MessageSquare, Timer, type LucideIcon } from "lucide-react";
import { auth, signOut } from "@/auth";
import { ContentSection } from "@/components/content-section";
import { ProfileImageForm } from "@/components/profile-image-form";
import { Button } from "@/components/ui/button";
import { getUserActivity, recommendationsFromActivity, type MediaSnapshot } from "@/lib/user-activity";

export async function AccountPage({
  title,
  mode
}: {
  title: string;
  mode: "profile" | "favorites" | "watched" | "watch-later" | "lists";
}) {
  const session = await auth();
  if (!session?.user) redirect("/giris");

  const activity = await getUserActivity(session.user.id);

  if (mode === "profile") {
    const recommendations = recommendationsFromActivity(activity);
    const genres = favoriteGenres(activity.favorites);
    const displayName = session.user.name || session.user.email || "CineScope";
    const initial = displayName.slice(0, 1).toUpperCase();
    const badges = [
      activity.favorites.some((item) => item.genres.includes("Bilim Kurgu")) ? "Bilim Kurgu Sever" : null,
      activity.watched.length >= 10 ? "10 \u0130cerik \u0130zledi" : null,
      activity.ratings.length >= 5 ? "Puan Avc\u0131s\u0131" : null,
      activity.comments.length > 0 ? "\u0130lk Yorumunu Yazd\u0131" : null
    ].filter(Boolean);

    return (
      <section className="premium-shell pb-14 pt-6 md:pt-10">
        <div className="overflow-hidden rounded-[32px] bg-[#0B0B0D] text-white shadow-[0_30px_90px_rgba(17,17,17,0.18)]">
          <div className="relative p-5 md:p-8">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_10%,rgba(185,28,28,0.35),transparent_34%),linear-gradient(135deg,#111113,#070709)]" />
            <div className="relative grid gap-6 lg:grid-cols-[1fr_360px] lg:items-end">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-end">
                <div className="relative flex h-28 w-28 shrink-0 items-center justify-center overflow-hidden rounded-[30px] bg-white text-4xl font-black text-[#111111] ring-1 ring-white/20">
                  {session.user.image ? <Image src={session.user.image} alt="Profil" fill sizes="112px" className="object-cover" /> : initial}
                </div>
                <div>
                  <p className="text-[12px] font-black uppercase tracking-wide text-primary">Kullan&#305;c&#305; profili</p>
                  <h1 className="mt-2 text-[38px] font-black leading-none tracking-[-0.055em] md:text-[58px]">{displayName}</h1>
                  <p className="mt-3 text-sm font-semibold text-white/62">
                    Rol: {session.user.role} &middot; Favoriler, izlediklerim ve sana &#246;zel &#246;neriler burada.
                  </p>
                </div>
              </div>

              <form
                action={async () => {
                  "use server";
                  await signOut({ redirectTo: "/" });
                }}
                className="lg:justify-self-end"
              >
                <Button type="submit" variant="outline" className="h-12 rounded-2xl border-white/16 bg-white/10 px-5 text-white hover:bg-white hover:text-[#111111]">
                  <LogOut className="h-4 w-4" />
                  &#199;&#305;k&#305;&#351; yap
                </Button>
              </form>
            </div>
          </div>

          <div className="grid gap-3 border-t border-white/10 bg-white/[0.035] p-5 md:grid-cols-4 md:p-6">
            <Stat icon={Heart} label="Favori" value={activity.favorites.length} dark />
            <Stat icon={ListChecks} label={"\u0130zledim"} value={activity.watched.length} dark />
            <Stat icon={Timer} label={"\u0130zleme Listesi"} value={activity.watchLater.length} dark />
            <Stat icon={MessageSquare} label="Yorum" value={activity.comments.length} dark />
          </div>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_380px]">
          <section className="rounded-[26px] border border-black/6 bg-white p-5 shadow-[0_18px_55px_rgba(17,17,17,0.07)] dark:border-white/10 dark:bg-[#0B0B0B]">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-[12px] font-black uppercase tracking-wide text-primary">Sana &#246;zel</p>
                <h2 className="mt-1 text-[24px] font-black tracking-[-0.04em] text-[#111111] dark:text-white">&#214;neriler</h2>
              </div>
              <span className="rounded-full bg-primary/10 px-3 py-1.5 text-xs font-black text-primary">Ak&#305;ll&#305; se&#231;im</span>
            </div>
            <div className="mt-5 grid gap-3">
              {recommendations.length ? (
                recommendations.slice(0, 5).map(({ item, reason }) => (
                  <div key={item.slug} className="grid grid-cols-[64px_1fr] gap-4 rounded-[20px] bg-[#F7F7F7] p-3 dark:bg-white/5">
                    <span className="relative h-20 w-16 overflow-hidden rounded-[14px] bg-muted">
                      <Image src={item.poster} alt="" fill sizes="64px" className="object-cover" />
                    </span>
                    <div className="min-w-0 py-1">
                      <p className="truncate text-base font-black text-[#111111] dark:text-white">{item.title}</p>
                      <p className="mt-1 text-xs font-bold text-primary">{item.rating.toFixed(1)} &middot; {item.year}</p>
                      <p className="mt-2 line-clamp-2 text-xs leading-5 text-[#555555] dark:text-white/58">{reason}</p>
                    </div>
                  </div>
                ))
              ) : (
                <EmptyState title="Oneri icin birkac icerik sec" text="Favori, izledim veya puanlama yaptiginda oneriler kisisellesir." />
              )}
            </div>
          </section>

          <div className="space-y-6">
            <ProfileImageForm initialImage={session.user.image} name={displayName} />
            <section className="rounded-[26px] border border-black/6 bg-white p-5 shadow-[0_18px_55px_rgba(17,17,17,0.07)] dark:border-white/10 dark:bg-[#0B0B0B]">
              <h2 className="text-[22px] font-black text-[#111111] dark:text-white">Rozetler</h2>
              <div className="mt-4 grid gap-3">
                {badges.length ? (
                  badges.map((badge) => (
                    <div key={badge} className="flex items-center gap-3 rounded-[16px] bg-primary/10 p-3 text-sm font-black text-primary">
                      <Award className="h-5 w-5" />
                      {badge}
                    </div>
                  ))
                ) : (
                  <EmptyState title="Rozetler hazirlaniyor" text="Ilk favorini, puanini veya yorumunu eklediginde rozet kazanirsin." compact />
                )}
              </div>
              <h3 className="mt-6 text-sm font-black text-[#111111] dark:text-white">Favori t&#252;rlerin</h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {genres.length ? (
                  genres.map((genre) => <span key={genre} className="rounded-full bg-[#F7F7F7] px-3 py-1.5 text-xs font-bold dark:bg-white/8">{genre}</span>)
                ) : (
                  <span className="text-xs text-[#555555] dark:text-white/58">Hen&#252;z yok</span>
                )}
              </div>
            </section>
          </div>
        </div>

        <AccountCollection title="Son favorilerin" items={activity.favorites.slice(0, 6)} />
        <AccountCollection title="Son izlediklerin" items={activity.watched.slice(0, 6)} />
      </section>
    );
  }

  if (mode === "lists") {
    const lists = [
      { title: "Favoriler", count: activity.favorites.length, text: "Begendigin filmler ve diziler." },
      { title: "Izlediklerim", count: activity.watched.length, text: "Tamamladigin icerikler." },
      { title: "Izleyeceklerim", count: activity.watchLater.length, text: "Sonra izlemek icin ayirdiklarin." }
    ];

    return (
      <section className="premium-shell py-10">
        <h1 className="text-[42px] font-black tracking-[-0.04em]">{title}</h1>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {lists.map((list) => (
            <div key={list.title} className="rounded-[22px] border border-black/5 bg-white p-5 shadow-[0_16px_42px_rgba(17,17,17,0.07)] dark:border-white/10 dark:bg-[#0B0B0B]">
              <p className="text-[26px] font-black text-primary">{list.count}</p>
              <h2 className="mt-3 text-lg font-black">{list.title}</h2>
              <p className="mt-2 text-sm text-[#555555] dark:text-white/58">{list.text}</p>
              <p className="mt-4 rounded-full bg-[#F7F7F7] px-3 py-1.5 text-xs font-bold dark:bg-white/8">Private liste</p>
            </div>
          ))}
        </div>
      </section>
    );
  }

  const items = mode === "favorites" ? activity.favorites : mode === "watched" ? activity.watched : activity.watchLater;
  if (!items.length) {
    return (
      <section className="premium-shell py-10">
        <h1 className="text-[42px] font-black tracking-[-0.04em]">{title}</h1>
        <EmptyState title={`${title} bos`} text="Film veya dizi detayinda ilgili butona bastiginda burada gorunecek." />
      </section>
    );
  }

  return <ContentSection title={title} items={items} />;
}

function AccountCollection({ title, items }: { title: string; items: MediaSnapshot[] }) {
  if (!items.length) return null;
  return <ContentSection title={title} items={items} />;
}

function EmptyState({ title, text, compact = false }: { title: string; text: string; compact?: boolean }) {
  return (
    <div className={`rounded-[22px] border border-dashed border-black/12 bg-white text-center shadow-[0_16px_42px_rgba(17,17,17,0.05)] dark:border-white/10 dark:bg-[#0B0B0B] ${compact ? "p-5" : "mt-6 p-8"}`}>
      <Film className="mx-auto h-8 w-8 text-primary" />
      <h2 className="mt-4 text-lg font-black">{title}</h2>
      <p className="mt-2 text-sm text-[#555555] dark:text-white/58">{text}</p>
    </div>
  );
}

function Stat({ icon: Icon, label, value, dark = false }: { icon: LucideIcon; label: string; value: number; dark?: boolean }) {
  return (
    <div className={dark ? "rounded-[22px] border border-white/10 bg-white/8 p-4" : "rounded-[20px] bg-[#F7F7F7] p-4 dark:bg-white/5"}>
      <Icon className="h-5 w-5 text-primary" />
      <p className={`mt-4 text-[30px] font-black tracking-[-0.04em] ${dark ? "text-white" : "text-[#111111] dark:text-white"}`}>{value}</p>
      <p className={`text-xs font-bold ${dark ? "text-white/58" : "text-[#555555] dark:text-white/58"}`}>{label}</p>
    </div>
  );
}

function favoriteGenres(items: MediaSnapshot[]) {
  const counts = new Map<string, number>();
  for (const item of items) {
    for (const genre of item.genres) counts.set(genre, (counts.get(genre) ?? 0) + 1);
  }
  return [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 6).map(([genre]) => genre);
}
