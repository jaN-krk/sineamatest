import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Award, Bookmark, Play, Star } from "lucide-react";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { CastGrid } from "@/components/cast-grid";
import { CinemaShowtimePanel } from "@/components/cinema-showtime-panel";
import { CommentPanel } from "@/components/comment-panel";
import { JsonLd } from "@/components/json-ld";
import { MediaActions, RatingButton } from "@/components/media-actions";
import { MovieCard } from "@/components/movie-card";
import { TrackPageView } from "@/components/track-page-view";
import type { MediaItem } from "@/lib/demo-data";
import { relatedMedia } from "@/lib/demo-data";
import { staticProviderInfo, type ProviderInfo } from "@/lib/provider-service";
import { absoluteUrl, formatMinutes } from "@/lib/utils";

type DetailMedia = MediaItem & { providerLogos?: ProviderInfo[] };

export function MediaDetail({ item }: { item: DetailMedia }) {
  const related = relatedMedia(item, 6);
  const base = item.type === "series" ? `/dizi/${item.slug}` : `/film/${item.slug}`;
  const sideLinks =
    item.type === "movie"
      ? [
          ["Gerçek Hikaye Kontrolü", `${item.country} bağlamı, esin kaynakları ve kurgu-gerçek ayrımını oku.`, `${base}/gercek-hikaye-mi`],
          ["Çekim Yerleri", `${item.title} atmosferini kuran ülke ve mekan notlarını gör.`, `${base}/nerede-cekildi`],
          ["Oyuncu Rehberi", `${item.cast.slice(0, 3).join(", ")} ve karakter bağlantılarını keşfet.`, `${base}/oyuncular`]
        ]
      : [
          ["Karakterler", `${item.title} karakterlerini, oyuncu karşılıklarını ve ana ekip bağlantılarını gör.`, `${base}/karakterler`],
          ["Benzer Diziler", `${item.genres.slice(0, 2).join(", ") || "Benzer tür"} hissini taşıyan güncel dizi önerilerini keşfet.`, "/diziler"],
          ["Oyuncular", `${item.cast.slice(0, 4).join(", ") || "Ana oyuncu kadrosu"} ve karakter bağlantılarını incele.`, "#oyuncular"],
          ["İncelemeler", `${item.year} yapımı ${item.title} için spoilersız yorum, puan ve izleyici notlarını oku.`, "#incelemeler"]
        ];
  const tabs = [
    ["Genel Bakış", "#genel-bakis"],
    ["Oyuncular", "#oyuncular"],
    ["Detaylar", "#detaylar"],
    ["Galeri", "#galeri"],
    ["İncelemeler", "#incelemeler"],
    ...(item.type === "movie"
      ? [
          ["Sinemalar", "#sinemalar"],
          ["Gerçek Hikaye", `${base}/gercek-hikaye-mi`],
          ["Çekim Yerleri", `${base}/nerede-cekildi`]
        ]
      : [["Karakterler", `${base}/karakterler`]])
  ];

  return (
    <>
      <Breadcrumbs
        items={[
          { label: item.type === "series" ? "Diziler" : "Filmler", href: item.type === "series" ? "/diziler" : "/filmler" },
          { label: item.genres[0] ?? "Detay" },
          { label: item.title }
        ]}
      />
      <TrackPageView path={base} media={item} />

      <section className="relative -mt-[72px] overflow-hidden bg-[#070707] pb-8 pt-[calc(5rem+72px)] text-white md:pt-[calc(6rem+72px)]">
        <Image src={item.backdrop || item.poster} alt="" fill loading="eager" sizes="100vw" className="object-cover opacity-48" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,.94),rgba(0,0,0,.66),rgba(0,0,0,.24)),linear-gradient(180deg,rgba(0,0,0,.1),#070707)]" />
        <div className="premium-shell relative">
          <div className="grid min-w-0 gap-6 lg:grid-cols-[300px_1fr] lg:gap-8">
            <div className="relative mx-auto aspect-[2/3] w-[min(300px,78vw)] overflow-hidden rounded-[26px] bg-white shadow-[0_28px_80px_rgba(0,0,0,0.38)] sm:w-[min(340px,62vw)] lg:mx-0 lg:w-auto">
              <Image src={item.poster} alt={`${item.title} afişi`} fill sizes="300px" className="object-cover" loading="eager" />
            </div>

            <div className="min-w-0 max-w-full self-center overflow-hidden pb-2 lg:self-end">
              <p className="mb-3 inline-flex rounded-full bg-primary px-3 py-1 text-[11px] font-black uppercase tracking-wide text-white">
                {item.type === "series" ? "Dizi" : "Film"}
              </p>
              <h1 className="max-w-4xl break-words text-[38px] font-black leading-[1.02] tracking-[-0.045em] md:text-[70px] md:leading-[0.98]">{item.title}</h1>
              <div className="mt-5 flex flex-wrap items-center gap-2 text-[14px] font-bold text-white/70">
                <span>{item.year}</span>
                <span className="h-1 w-1 rounded-full bg-primary" />
                <span>{formatMinutes(item.runtime)}</span>
                <span className="h-1 w-1 rounded-full bg-primary" />
                <span>{item.genres.slice(0, 4).join(", ")}</span>
              </div>

              <p className="mt-6 max-w-3xl text-[17px] leading-8 text-white/74">{item.summary}</p>

              <div className="mt-8 grid max-w-full gap-3 sm:grid-cols-[112px_132px_132px_auto]">
                <ScoreBox label="TMDb" value={item.rating.toFixed(1)} />
                <ScoreBox label="Kullanıcı Puanı" value={item.rating.toFixed(1)} star />
                <ScoreBox label="Editör Puanı" value={item.editorRating.toFixed(1)} star />
                <RatingButton key={`rating-${item.slug}`} media={item} />
              </div>

              <div id="detaylar" className="mt-8 grid scroll-mt-28 gap-3 text-[14px]">
                <MetaRow label="Yönetmen" value={item.director} />
                <MetaRow label="Senarist" value={item.writers.join(", ") || "Bilgi yok"} />
                <MetaRow label="Oyuncular" value={item.cast.slice(0, 4).join(", ")} />
                <MetaRow
                  label="Platformlar"
                  value={item.platforms.length ? item.platforms.join(", ") : "Bu içerik için Türkiye platform bilgisi henüz görünmüyor."}
                  providers={item.providerLogos}
                />
                <MetaRow label="Yaş Sınırı" value={item.ageRating} />
              </div>

              <div className="mt-8">
                <MediaActions key={`actions-${item.slug}`} media={item} trailerUrl={item.trailerUrl} />
              </div>
            </div>
          </div>

          <div className="mt-10 flex gap-7 overflow-x-auto border-b border-white/12 text-[13px] font-bold">
          {tabs.map(([label, href], index) => (
            <Link
              href={href}
              key={label}
              className={index === 0 ? "shrink-0 border-b-2 border-primary pb-4 text-primary" : "shrink-0 pb-4 text-white/62 transition hover:text-white"}
            >
              {label}
            </Link>
          ))}
          </div>
        </div>
      </section>

      <section className="premium-shell grid gap-8 pt-8 pb-12 lg:grid-cols-[minmax(0,1fr)_430px] xl:grid-cols-[minmax(0,1fr)_460px]">
        <div className="space-y-6">
          {item.type === "movie" ? (
            <div id="sinemalar" className="scroll-mt-28">
              <CinemaShowtimePanel media={item} compact />
            </div>
          ) : null}

          <InfoCard id="genel-bakis" title="Özet">
            <p>{item.longDescription}</p>
            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <MetaMini label="Ülke" value={item.country} />
              <MetaMini label="Dil" value={item.language} />
              <MetaMini label="Sinema deneyimi" value={item.type === "movie" ? "Bilet, salon ve format seçenekleri kontrol edilebilir." : "Sezon, karakter ve oyuncu bilgileri tek yerde."} />
              <MetaMini label="Kredi sonrası" value={item.hasPostCreditScene ? "Var" : "Hayır"} />
            </div>
          </InfoCard>

          <InfoCard title="Karar Kartı">
            <div className="grid gap-3 sm:grid-cols-2">
              <MetaMini label="İzlenir mi?" value={item.rating >= 7.5 ? "Evet, güçlü bir tercih." : "Türe ilgin varsa değerlendir."} />
              <MetaMini label="Kimlere uygun?" value={item.genres.slice(0, 2).join(", ") || "Tür sevenlere"} />
              <MetaMini label="Tempo" value={item.runtime <= 100 ? "Kısa ve akıcı" : item.contentLevels.violence > 3 ? "Yoğun ve yüksek tempolu" : "Orta tempo"} />
              <MetaMini label="Duygu tonu" value={item.contentLevels.horror > 2 ? "Gergin" : item.familyFriendly ? "Sıcak ve aile dostu" : "Sinematik"} />
              <MetaMini label="En iyi zaman" value={item.runtime > 140 ? "Akşam uzun seans" : "Hafta içi kısa seans"} />
              <MetaMini label="Kiminle?" value={item.familyFriendly ? "Aileyle" : "Arkadaşla veya yalnız"} />
            </div>
          </InfoCard>

          <InfoCard id="oyuncular" title="Oyuncular">
            <CastGrid members={item.castProfiles} limit={8} compact />
          </InfoCard>

          <InfoCard title="Benzer İçerikler" action={<Link href={`${base}/benzerleri`} className="text-[13px] font-bold text-primary">Tümünü Gör</Link>}>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
              {related.map((movie) => (
                <MovieCard key={movie.slug} item={movie} />
              ))}
            </div>
          </InfoCard>

          <InfoCard id="incelemeler" title="İncelemeler">
            <CommentPanel media={item} />
          </InfoCard>
        </div>

        <div className="space-y-6">
          <div id="galeri" className="relative aspect-video scroll-mt-28 overflow-hidden rounded-[22px] bg-[#111111] shadow-[0_18px_45px_rgba(17,17,17,0.16)]">
            <Image src={item.backdrop} alt={`${item.title} fragman görseli`} fill sizes="460px" className="object-cover opacity-80" />
            <div className="absolute inset-0 bg-black/30" />
            <a href={item.trailerUrl} target="_blank" rel="noreferrer" className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-white">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/20 backdrop-blur transition hover:bg-primary">
                <Play className="h-7 w-7 fill-white text-white" />
              </span>
              <span className="text-sm font-bold">Fragmanı İzle</span>
            </a>
          </div>

          {item.awards.length ? (
          <InfoCard title="Ödüller">
              <div className="space-y-3">
                {item.awards.map((award) => (
                  <div key={`${award.name}-${award.year}`} className="flex items-center gap-3 rounded-[16px] bg-[#F5F5F5] p-3 dark:bg-white/8">
                    <Award className="h-5 w-5 text-primary" />
                    <div>
                      <p className="text-sm font-black text-[#111111] dark:text-white">{award.name}</p>
                      <p className="text-xs text-[#555555] dark:text-white/58">
                        {award.result} · {award.year}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
          </InfoCard>
          ) : null}

          <div className="grid gap-4 sm:grid-cols-2">
            {sideLinks.map(([title, text, href]) => (
              <SmallLinkCard key={title} title={title} text={text} href={href} />
            ))}
          </div>
        </div>
      </section>

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": item.type === "series" ? "TVSeries" : "Movie",
          name: item.title,
          alternateName: item.originalTitle,
          image: item.poster,
          datePublished: String(item.year),
          contentRating: item.ageRating,
          genre: item.genres,
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: item.rating,
            ratingCount: 1280
          },
          trailer: item.trailerUrl,
          actor: item.castProfiles.map((member) => ({ "@type": "Person", name: member.name })),
          url: absoluteUrl(base)
        }}
      />
    </>
  );
}

function ScoreBox({ label, value, star = false }: { label: string; value: string; star?: boolean }) {
  return (
    <div className="rounded-[16px] border border-black/10 bg-white p-3 shadow-[0_8px_22px_rgba(17,17,17,0.05)] dark:border-white/10 dark:bg-[#101010]">
      <p className="text-[11px] font-bold text-[#555555] dark:text-white/58">{label}</p>
      <p className="mt-1 flex items-center gap-1 text-[18px] font-black text-[#111111] dark:text-white">
        {star ? <Star className="h-4 w-4 fill-gold text-gold" /> : <span className="rounded bg-[#F5C518] px-1.5 py-0.5 text-[10px] font-black text-black">TMDb</span>}
        {value}
      </p>
    </div>
  );
}

function MetaRow({ label, value, providers }: { label: string; value: string; providers?: ProviderInfo[] }) {
  const staticProviders = value
    .split(",")
    .map((name) => name.trim())
    .filter(Boolean)
    .map(staticProviderInfo)
    .filter((provider): provider is ProviderInfo => Boolean(provider));

  const visibleProviders = providers?.length ? providers : staticProviders;

  return (
    <div className="grid gap-2 sm:grid-cols-[120px_1fr]">
      <span className="text-xs font-black text-white/58">{label}</span>
      <div className="flex flex-wrap items-center gap-2 text-sm font-semibold text-white">
        {visibleProviders.length ? (
          visibleProviders.map((provider, index) => (
            <span key={`${provider.id}-${provider.name}-${index}`} title={provider.name} className="inline-flex items-center gap-2 rounded-[12px] border border-black/10 bg-white px-2 py-1 text-[#111111] shadow-sm dark:border-white/10 dark:bg-white/8 dark:text-white">
              {provider.logoUrl ? (
                <span className="relative h-6 w-6 overflow-hidden rounded-[7px] bg-[#111111]">
                  <Image src={provider.logoUrl} alt={provider.name} fill sizes="24px" className="object-cover" />
                </span>
              ) : null}
              <span className="text-xs font-bold">{provider.name}</span>
            </span>
          ))
        ) : (
          <span>{value.trim() || "Bu içerik için Türkiye platform bilgisi henüz görünmüyor."}</span>
        )}
      </div>
    </div>
  );
}

function InfoCard({ id, title, action, children }: { id?: string; title: string; action?: ReactNode; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-28 rounded-[22px] border border-black/5 bg-white p-5 shadow-[0_14px_42px_rgba(17,17,17,0.06)] dark:border-white/10 dark:bg-[#0B0B0B]">
      <div className="mb-4 flex items-center justify-between gap-4">
        <h2 className="text-[21px] font-black tracking-[-0.03em] text-[#111111] dark:text-white">{title}</h2>
        {action}
      </div>
      <div className="text-[14px] leading-7 text-[#555555] dark:text-white/64">{children}</div>
    </section>
  );
}

function MetaMini({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid gap-1 text-[13px] sm:grid-cols-[128px_1fr] sm:gap-3">
      <span className="font-black text-[#111111] dark:text-white">{label}</span>
      <span className="min-w-0 break-words">{value}</span>
    </div>
  );
}

function SmallLinkCard({ title, text, href }: { title: string; text: string; href: string }) {
  return (
    <Link href={href} className="rounded-[20px] border border-black/5 bg-white p-5 shadow-[0_12px_34px_rgba(17,17,17,0.06)] transition hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(17,17,17,0.12)] dark:border-white/10 dark:bg-[#0B0B0B]">
      <Bookmark className="h-5 w-5 text-primary" />
      <h3 className="mt-4 text-[15px] font-black text-[#111111] dark:text-white">{title}</h3>
      <p className="mt-2 text-[13px] leading-5 text-[#555555] dark:text-white/62">{text}</p>
      <p className="mt-4 text-[13px] font-black text-primary">Detayları Gör →</p>
    </Link>
  );
}
