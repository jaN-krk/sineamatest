import Image from "next/image";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd } from "@/components/json-ld";
import { MovieCard } from "@/components/movie-card";
import { SpoilerWarning } from "@/components/spoiler-warning";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { MediaItem } from "@/lib/demo-data";
import { relatedMedia } from "@/lib/demo-data";
import { absoluteUrl } from "@/lib/utils";

type Variant = "ending" | "true-story" | "locations" | "similar" | "cast" | "characters";

const labels: Record<Variant, string> = {
  ending: "Sonu Ne Demek?",
  "true-story": "Gerçek Hikaye mi?",
  locations: "Nerede Çekildi?",
  similar: "Benzerleri",
  cast: "Oyuncular",
  characters: "Karakterler"
};

export function ProgrammaticPage({ item, variant }: { item: MediaItem; variant: Variant }) {
  const related = relatedMedia(item, 5);
  const title = `${item.title} ${labels[variant]}`;
  const isSpoiler = variant === "ending";

  return (
    <>
      <Breadcrumbs
        items={[
          { label: item.type === "series" ? "Diziler" : "Filmler", href: item.type === "series" ? "/diziler" : "/filmler" },
          { label: item.title, href: item.type === "series" ? `/dizi/${item.slug}` : `/film/${item.slug}` },
          { label: labels[variant] }
        ]}
      />
      <article className="container grid gap-8 py-8 lg:grid-cols-[1fr_320px]">
        <div className="min-w-0">
          <Badge>{item.genres[0]}</Badge>
          <h1 className="mt-4 text-4xl font-black tracking-tight">{title}</h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-muted-foreground">
            {lead(item, variant)}
          </p>
          {isSpoiler ? <div className="mt-6"><SpoilerWarning /></div> : null}
          <div className="mt-8 space-y-6">
            {blocks(item, variant).map((block) => (
              <Card key={block.title}>
                <CardHeader><CardTitle>{block.title}</CardTitle></CardHeader>
                <CardContent className="space-y-3 leading-7 text-muted-foreground">
                  {block.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
        <aside className="space-y-6">
          <div className="relative aspect-[2/3] overflow-hidden rounded-lg shadow-premium">
            <Image src={item.poster} alt={`${item.title} afişi`} fill sizes="320px" className="object-cover" />
          </div>
          <Card>
            <CardHeader><CardTitle>Sık Sorulanlar</CardTitle></CardHeader>
            <CardContent className="space-y-4 text-sm">
              {faq(item, variant).map(([q, a]) => (
                <div key={q}>
                  <p className="font-bold">{q}</p>
                  <p className="mt-1 text-muted-foreground">{a}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </aside>
      </article>
      <section className="container pb-12">
        <h2 className="mb-5 text-2xl font-black">İlgili içerikler</h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {related.map((movie) => <MovieCard key={movie.slug} item={movie} />)}
        </div>
      </section>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": variant === "ending" ? "Article" : "FAQPage",
          headline: title,
          mainEntityOfPage: absoluteUrl(`/film/${item.slug}`),
          mainEntity: faq(item, variant).map(([name, acceptedAnswer]) => ({
            "@type": "Question",
            name,
            acceptedAnswer: { "@type": "Answer", text: acceptedAnswer }
          }))
        }}
      />
    </>
  );
}

function lead(item: MediaItem, variant: Variant) {
  const map: Record<Variant, string> = {
    ending: `${item.title} finali, karakterlerin seçimlerini ve filmin ana temasını bir araya getirir. Aşağıdaki açıklama spoiler içerir ve finaldeki belirsiz noktaları sadeleştirir.`,
    "true-story": `${item.title} gerçek bir hikayeden birebir uyarlama gibi sunulmaz; ancak temaları ve dönemsel referansları gerçek dünyayla karşılaştırmaya açıktır.`,
    locations: `${item.title} atmosferini kuran mekanlar, filmin tür hissini doğrudan etkiler. Çekim yerleri ve temsil ettiği anlamlar aşağıda özetlenir.`,
    similar: `${item.title} benzeri filmler arayanlar için tema, tempo, final yapısı ve karakter dinamiğine göre seçilmiş öneriler.`,
    cast: `${item.title} oyuncuları ve karakterleri, filmin çatışmasını taşıyan ana omurgayı oluşturur.`,
    characters: `${item.title} karakterleri arasındaki ilişkiler, sezon boyunca çatışma ve dönüşüm çizgisini belirler.`
  };
  return map[variant];
}

function blocks(item: MediaItem, variant: Variant) {
  const common = {
    title: "Kısa Cevap",
    paragraphs: [
      `${item.title}, ${item.genres.join(", ")} türlerinin beklentisini karakter motivasyonu ve atmosfer üzerinden karşılar.`,
      `Bu sayfa kısa cevapla başlar, ardından detaylı açıklama ve ilgili içerik bağlantılarıyla arama niyetini tamamlar.`
    ]
  };

  if (variant === "similar") {
    return [
      common,
      {
        title: "Neye göre benzer?",
        paragraphs: [
          `Öneriler; tür, tempo, final etkisi, karakter ilişkileri ve aile uygunluğu gibi sinyallerle gruplanır.`,
          `${item.title} sevenler özellikle ${item.genres[0]} tonu, ${item.director} anlatımı ve ${item.year} sonrası modern örneklerle devam edebilir.`
        ]
      }
    ];
  }

  if (variant === "cast" || variant === "characters") {
    return [
      common,
      {
        title: "Oyuncu ve karakter ilişkileri",
        paragraphs: [
          `Öne çıkan oyuncular: ${item.cast.join(", ")}.`,
          `Ana karakterler: ${item.characters.join(", ")}. Bu karakterler filmin temasını farklı açılardan görünür kılar.`
        ]
      }
    ];
  }

  return [
    common,
    {
      title: labels[variant],
      paragraphs: [
        `${item.title} için bu başlık, tek cümlelik cevabın ötesine geçerek bağlam, izleyici beklentisi ve iç linkleme ihtiyacını karşılar.`,
        `Kredi sonrası sahne: ${item.hasPostCreditScene ? "var" : "yok"}. Aileyle izleme durumu: ${item.familyFriendly ? "uygun" : "dikkat gerektirir"}.`
      ]
    }
  ];
}

function faq(item: MediaItem, variant: Variant): Array<[string, string]> {
  return [
    [`${item.title} aileyle izlenir mi?`, item.familyFriendly ? "Evet, yaş sınırı dikkate alınarak izlenebilir." : "Herkes için uygun değildir; yaş sınırı ve içerik düzeyi kontrol edilmeli."],
    [`${item.title} kredi sonrası sahne var mı?`, item.hasPostCreditScene ? "Evet, jenerik sonrası beklemeye değer bir sahne bilgisi vardır." : "Hayır, kredi sonrası sahne bilgisi yoktur."],
    [`Bu sayfa spoiler içeriyor mu?`, variant === "ending" ? "Evet, final açıklaması spoiler içerir." : "Hayır, genel bilgi ve rehber formatındadır."]
  ];
}
