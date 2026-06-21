import Image from "next/image";
import Link from "next/link";
import { Clapperboard, ListOrdered, MapPin, Search, ShieldCheck, Ticket } from "lucide-react";
import { ContentSection } from "@/components/content-section";
import { HeroSlider } from "@/components/hero-slider";
import { IntentHub } from "@/components/intent-hub";
import { MoodExplorer } from "@/components/mood-explorer";
import { PlatformMarquee } from "@/components/platform-marquee";
import { RecommendationSearch } from "@/components/recommendation-search";
import { TopTenStrip } from "@/components/top-ten-strip";
import { TrailerRail } from "@/components/trailer-rail";
import { getBlogArticles } from "@/lib/blog-service";
import { createMetadata } from "@/lib/seo";
import { getHomeContent } from "@/lib/tmdb-content";

export const dynamic = "force-dynamic";

export const metadata = createMetadata({
  title: "Ne İzlemeliyim? Film, Dizi ve Sinema Rehberi",
  description: "Vizyondaki filmler, yakın sinemalar, bilet bağlantıları, oyuncular, fragmanlar, öneriler ve film haberleri."
});

const guideCards = [
  {
    title: "Gerçek Hikayeler",
    text: "Uyarlamalarda kurgu ile gerçek arasındaki farkı gör.",
    href: "/blog",
    icon: ShieldCheck
  },
  {
    title: "İzleme Sıraları",
    text: "Film evrenlerini çıkış tarihi veya kronolojik sırayla takip et.",
    href: "/kullanici-listeleri",
    icon: ListOrdered
  },
  {
    title: "Çekim Yerleri",
    text: "Merak ettiğin sahnelerin hangi şehirde çekildiğini bul.",
    href: "/blog",
    icon: MapPin
  },
  {
    title: "Sinema ve Bilet",
    text: "Vizyondaki filmler için bilet, salon ve özel formatları kontrol et.",
    href: "/vizyonda",
    icon: Clapperboard
  }
];

export default async function HomePage() {
  const [content, blogArticles] = await Promise.all([getHomeContent(), getBlogArticles()]);
  const allItems = content.all;
  const currentYear = new Date().getFullYear();
  const releasedOrCinema = allItems.filter((item) => item.year < currentYear || item.platforms.includes("Sinema"));
  const family = releasedOrCinema.filter((item) => item.familyFriendly || item.genres.includes("Aile")).slice(0, 6);
  const childPicks = releasedOrCinema.filter((item) => item.childFriendly || item.genres.includes("Animasyon") || item.genres.includes("Aile")).slice(0, 6);
  const easy = [...releasedOrCinema, ...content.series]
    .filter((item, index, list) => list.findIndex((candidate) => candidate.slug === item.slug) === index)
    .filter((item) => item.runtime <= 110 || item.genres.includes("Komedi"))
    .slice(0, 6);
  const twist = releasedOrCinema.filter((item) => item.genres.some((genre) => ["Gizem", "Gerilim", "Bilim Kurgu"].includes(genre))).slice(0, 6);
  const trueStories = releasedOrCinema.filter((item) => item.summary.toLocaleLowerCase("tr").includes("gerçek") || item.genres.includes("Dram")).slice(0, 6);
  const postCredit = releasedOrCinema.filter((item) => item.hasPostCreditScene).slice(0, 6);
  const weekPicks = [...content.trending, ...content.series].slice(0, 6);
  const topTen = [...content.trending, ...content.popular, ...content.nowPlaying]
    .filter((item, index, list) => list.findIndex((candidate) => candidate.slug === item.slug) === index)
    .slice(0, 10);

  return (
    <>
      <HeroSlider slides={content.heroSlides} />
      <PlatformMarquee items={content.all} />
      <IntentHub />
      <TopTenStrip items={topTen} />
      <CineScopeBento nowPlayingCount={content.nowPlaying.length} />

      <ContentSection eyebrow="Sinemada" title="Vizyondaki Filmler" href="/vizyonda" items={content.nowPlaying.slice(0, 6)} />
      <ContentSection eyebrow="Popüler" title="Bugün En Çok Aranan Filmler" href="/populer" items={content.trending.slice(0, 6)} />
      <ContentSection eyebrow="Dizi keşfi" title="En Çok Aranan Diziler" href="/diziler" items={content.series.slice(0, 6)} />
      <TrailerRail items={[...content.upcoming, ...content.upcomingSeries, ...content.nowPlaying]} />
      <ContentSection eyebrow="Bu hafta" title="Bu Hafta Ne İzlenir?" href="/populer" items={weekPicks} />

      <section className="premium-shell py-9">
        <div className="mb-5 flex items-end justify-between gap-4">
          <div>
            <p className="text-[12px] font-black uppercase tracking-wide text-primary">Blog</p>
            <h2 className="mt-1 text-[30px] font-black tracking-[-0.04em] text-[#111111] dark:text-white">Film Haberleri ve Gündem Yazıları</h2>
          </div>
          <Link href="/blog" className="text-[13px] font-bold text-primary">
            Tümünü Gör
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {blogArticles.slice(0, 3).map((article) => (
            <Link key={article.slug} href={`/blog/${article.slug}`} className="group">
              <article className="relative min-h-[250px] overflow-hidden rounded-[22px] bg-[#111111] p-5 text-white shadow-[0_18px_48px_rgba(17,17,17,0.16)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_26px_58px_rgba(17,17,17,0.24)]">
                {article.coverUrl ? <Image src={article.coverUrl} alt="" fill sizes="390px" className="object-cover opacity-88 transition duration-500 group-hover:scale-105" /> : null}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/72 to-black/12" />
                <div className="relative flex min-h-[210px] flex-col justify-end">
                  <p className="mb-3 text-[12px] font-black uppercase tracking-wide text-primary">{article.category}</p>
                  <h3 className="max-w-[330px] text-[24px] font-black leading-tight tracking-[-0.03em] drop-shadow-[0_2px_14px_rgba(0,0,0,0.65)]">{article.title}</h3>
                  <p className="mt-3 line-clamp-2 max-w-[340px] text-sm font-semibold leading-6 text-white/86 drop-shadow-[0_2px_10px_rgba(0,0,0,0.65)]">{article.excerpt}</p>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </section>

      <ContentSection eyebrow="Yakında" title="Yakında Gelecek Film ve Diziler" href="/yakinda" items={[...content.upcoming, ...content.upcomingSeries].slice(0, 6)} />
      <ContentSection eyebrow="Çocuk modu" title="Çocuk Filmleri ve Aile İçerikleri" href="/filmler" items={childPicks} />
      <ContentSection eyebrow="Aile modu" title="Aileyle İzlenir" href="/filmler" items={family} />
      <ContentSection eyebrow="Hafif seçimler" title="Kafa Yormayan Film ve Diziler" href="/populer" items={easy} />
      <ContentSection eyebrow="Gizem ve gerilim" title="Sonu Şaşırtan Filmler" href="/blog" items={twist} />
      <ContentSection eyebrow="Merak edilenler" title="Gerçek Hikayeden Uyarlananlar" href="/blog" items={trueStories} />
      {postCredit.length ? <ContentSection eyebrow="Marvel/DC merakı" title="Kredi Sonrası Sahnesi Olanlar" href="/blog" items={postCredit} /> : null}

      <MoodExplorer items={allItems} />
      <RecommendationSearch items={content.all} />

      <section className="premium-shell pb-14 pt-4">
        <div className="grid gap-4 rounded-[24px] border border-black/5 bg-white p-4 shadow-[0_18px_55px_rgba(17,17,17,0.07)] md:grid-cols-4 dark:border-white/10 dark:bg-[#0B0B0B]">
          {guideCards.map(({ title, text, href, icon: Icon }) => (
            <Link key={title} href={href} className="rounded-[18px] p-4 transition hover:-translate-y-1 hover:bg-[#F5F5F5] dark:hover:bg-white/8">
              <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-[14px] bg-primary/10 text-primary">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="text-[15px] font-black text-[#111111] dark:text-white">{title}</h3>
              <p className="mt-2 text-[13px] leading-5 text-[#555555] dark:text-white/62">{text}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}

function CineScopeBento({ nowPlayingCount }: { nowPlayingCount: number }) {
  return (
    <section className="premium-shell py-10">
      <div className="grid gap-4 md:grid-cols-[1.05fr_1.1fr_0.85fr]">
        <div className="rounded-[28px] bg-[#111111] p-7 text-white shadow-[0_22px_70px_rgba(17,17,17,0.16)]">
          <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary">
            <Ticket className="h-5 w-5" />
          </span>
          <h2 className="mt-8 text-[34px] font-black leading-tight tracking-[-0.05em]">Sinemaya gitmeden önce en iyi seansı seç.</h2>
          <p className="mt-4 text-sm leading-6 text-white/68">
            Vizyondaki filmi, yakın salonu, bilet sayfasını, özel formatı ve fiyat ipucunu aynı akışta gör.
          </p>
          <Link href="/vizyonda" className="mt-6 inline-flex rounded-[14px] bg-white px-4 py-3 text-sm font-black text-[#111111]">
            Sinemadakilere bak
          </Link>
        </div>

        <div className="grid gap-4">
          <div className="rounded-[28px] border border-black/6 bg-white p-7 shadow-[0_18px_55px_rgba(17,17,17,0.07)] dark:border-white/10 dark:bg-[#0B0B0B]">
            <p className="text-[12px] font-black uppercase tracking-wide text-primary">Neden var?</p>
            <h2 className="mt-4 max-w-xl text-[30px] font-black leading-tight tracking-[-0.04em] text-[#111111] dark:text-white">
              Film seçmek artık sadece puana bakmak değil.
            </h2>
            <p className="mt-4 text-sm leading-6 text-[#555555] dark:text-white/62">
              İnsanlar en çok nerede izlenir, bilet nerede, benzer ne var ve oyuncuları kim diye arıyor. CineScope bu karar anını tek yerde toplar.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-[24px] border border-black/6 bg-white p-5 shadow-[0_14px_42px_rgba(17,17,17,0.06)] dark:border-white/10 dark:bg-[#0B0B0B]">
              <Clapperboard className="h-6 w-6 text-primary" />
              <p className="mt-5 text-[28px] font-black tracking-[-0.04em]">{nowPlayingCount}+</p>
              <p className="text-sm font-bold text-[#555555] dark:text-white/58">vizyon sinyali</p>
            </div>
            <div className="rounded-[24px] border border-black/6 bg-white p-5 shadow-[0_14px_42px_rgba(17,17,17,0.06)] dark:border-white/10 dark:bg-[#0B0B0B]">
              <Search className="h-6 w-6 text-primary" />
              <p className="mt-5 text-[28px] font-black tracking-[-0.04em]">AI</p>
              <p className="text-sm font-bold text-[#555555] dark:text-white/58">zevke göre öneri</p>
            </div>
          </div>
        </div>

        <div className="grid gap-4">
          <div className="rounded-[24px] border border-black/6 bg-white p-5 shadow-[0_14px_42px_rgba(17,17,17,0.06)] dark:border-white/10 dark:bg-[#0B0B0B]">
            <MapPin className="h-6 w-6 text-primary" />
            <h3 className="mt-5 text-lg font-black">Yakındaki sinemalar</h3>
            <p className="mt-2 text-sm leading-6 text-[#555555] dark:text-white/62">Konum izniyle salonları mesafeye göre sırala.</p>
          </div>
          <div className="rounded-[24px] border border-black/6 bg-white p-5 shadow-[0_14px_42px_rgba(17,17,17,0.06)] dark:border-white/10 dark:bg-[#0B0B0B]">
            <ListOrdered className="h-6 w-6 text-primary" />
            <h3 className="mt-5 text-lg font-black">Blog ve haber akışı</h3>
            <p className="mt-2 text-sm leading-6 text-[#555555] dark:text-white/62">Film haberleri, çekim yeri, oyuncu ve vizyon gündemleri.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
