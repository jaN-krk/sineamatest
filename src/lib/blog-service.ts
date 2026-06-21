import { articles as fallbackArticles } from "@/lib/demo-data";
import { prisma } from "@/lib/prisma";
import { sanitizeUserText } from "@/lib/security";
import { slugify } from "@/lib/utils";

export type BlogArticle = {
  id?: string;
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  category: string;
  coverUrl?: string | null;
  published: boolean;
  scheduledAt?: string | null;
  createdAt?: string;
};

function fallbackBody(title: string) {
  return `${title} hakkında güncel durum, izleme kararı, oyuncu/fragman notları ve kullanıcıların en çok aradığı sorular bu yazıda toparlandı. CineScope TR blog yazıları kısa cevapla başlar, ardından detay, kaynak kontrolü, aile uygunluğu ve benzer içerik önerileriyle devam eder.`;
}

const supplementalArticles: BlogArticle[] = [
  {
    slug: "spider-man-brand-new-day-2026-vizyon-tarihi",
    title: "Örümcek-Adam: Yepyeni Bir Gün ne zaman vizyona girecek?",
    excerpt: "Yeni Spider-Man filmi için vizyon tarihi, oyuncu söylentileri, fragman beklentisi ve bilet sayfası takibi.",
    body: "Örümcek-Adam: Yepyeni Bir Gün, 2026 yazının en çok aranan Marvel başlıklarından biri. Kullanıcıların temel sorusu vizyon tarihi, resmi fragman, oyuncu kadrosu ve Türkiye bilet satışının ne zaman açılacağı. Bu yazı, film sayfasındaki güncel bilgilerle birlikte vizyon takibi, özel format beklentisi, IMAX/4DX ihtimali ve fragman bağlantılarını tek akışta toplar. Bilet satışları açıldığında Paribu Cineverse ve Biletinial yönlendirmeleri film detayında öne çıkarılır.",
    category: "Haber",
    coverUrl: "https://image.tmdb.org/t/p/original/8rpDcsfLJypbO6vREc0547VKqEv.jpg",
    published: true
  },
  {
    slug: "house-of-the-dragon-yeni-sezon-hbo-max",
    title: "House of the Dragon yeni sezon gündemi neden bu kadar büyüdü?",
    excerpt: "HBO Max tarafındaki yeni sezon beklentisi, oyuncular, fragmanlar ve Game of Thrones evreni aramaları.",
    body: "House of the Dragon, fantastik dizi aramalarında en güçlü başlıklardan biri olmaya devam ediyor. Kullanıcılar yeni sezon tarihi, bölüm sayısı, oyuncu değişiklikleri, fragman ve HBO Max izleme durumunu aynı yerde görmek istiyor. CineScope TR bu tip dizilerde sezon takibi, karakter bağlantıları, benzer dizi önerileri ve platform bilgilerini birlikte sunar.",
    category: "Dizi Gündemi",
    coverUrl: "https://image.tmdb.org/t/p/original/9xxLWtnFxkpJ2h1uthpvCRK6vta.jpg",
    published: true
  },
  {
    slug: "vizyondaki-cocuk-filmleri-nasil-secilir",
    title: "Çocuk filmleri seçerken nelere bakılmalı?",
    excerpt: "Aile uygunluğu, yaş sınırı, tempo, süre, ses seviyesi ve sinema formatı için pratik kontrol listesi.",
    body: "Çocukla sinemaya gitmeden önce yalnızca afişe bakmak yeterli değildir. Yaş sınırı, filmin süresi, korkutucu sahne ihtimali, dublaj seçeneği, salonun ses seviyesi ve seans saati kararın parçasıdır. CineScope TR çocuk filmleri bölümünde aile dostu içerikleri, yakın salonları ve bilet bağlantılarını daha okunur şekilde ayırır.",
    category: "Aile",
    coverUrl: "https://image.tmdb.org/t/p/original/3Rfvhy1Nl6sSGJwyjb0QiZzZYlB.jpg",
    published: true
  },
  {
    slug: "imax-4dx-screenx-hangi-filmde-deger",
    title: "IMAX, 4DX ve ScreenX hangi filmde değer?",
    excerpt: "Özel format seçerken aksiyon yoğunluğu, görüntü ölçeği, ses tasarımı ve fiyat farkı nasıl okunur?",
    body: "Her film özel formatta daha iyi değildir. Büyük ölçekli aksiyon, bilim kurgu, animasyon ve görsel efekt ağırlıklı filmler IMAX veya ScreenX tarafında daha fazla karşılık verebilir. 4DX ise hareket ve çevresel efektleri seven kullanıcılar için anlamlıdır. CineScope TR vizyon sayfasında özel format bilgisini bilet ve salon alanıyla birlikte göstermeyi hedefler.",
    category: "Sinema",
    coverUrl: "https://image.tmdb.org/t/p/original/9nhjGaFLKtddDPtPaX5EmKqsWdH.jpg",
    published: true
  }
];

export async function getBlogArticles(includeDrafts = false): Promise<BlogArticle[]> {
  if (process.env.DATABASE_URL) {
    try {
      const rows = await prisma.article.findMany({
        where: includeDrafts ? {} : { published: true },
        orderBy: { createdAt: "desc" },
        take: 60
      });
      if (rows.length) {
        return rows.map((row) => ({
          id: row.id,
          slug: row.slug,
          title: row.title,
          excerpt: row.excerpt,
          body: row.body,
          category: row.category,
          coverUrl: row.coverUrl,
          published: row.published,
          scheduledAt: row.scheduledAt?.toISOString() ?? null,
          createdAt: row.createdAt.toISOString()
        }));
      }
    } catch {
      // fallback below
    }
  }

  const fallback = fallbackArticles.map((article) => ({
    slug: article.slug,
    title: article.title,
    excerpt: article.excerpt,
    body: fallbackBody(article.title),
    category: article.category,
    coverUrl: article.cover,
    published: true
  }));
  return [...supplementalArticles, ...fallback];
}

export async function getBlogArticle(slug: string, includeDrafts = false) {
  const articles = await getBlogArticles(includeDrafts);
  return articles.find((article) => article.slug === slug) ?? null;
}

export async function createBlogArticle(input: {
  title: string;
  excerpt: string;
  body: string;
  category: string;
  coverUrl?: string | null;
  published?: boolean;
  scheduledAt?: string | null;
}) {
  const title = sanitizeUserText(input.title).slice(0, 160);
  const excerpt = sanitizeUserText(input.excerpt).slice(0, 260);
  const body = sanitizeUserText(input.body).slice(0, 12000);
  const category = sanitizeUserText(input.category || "Haber").slice(0, 80);
  const coverUrl = input.coverUrl ? sanitizeUserText(input.coverUrl).slice(0, 600) : null;
  const scheduledAt = input.scheduledAt ? new Date(input.scheduledAt) : null;
  const hasSchedule = scheduledAt instanceof Date && !Number.isNaN(scheduledAt.getTime());
  const slug = slugify(title);

  if (!title || !excerpt || !body) return null;

  if (process.env.DATABASE_URL) {
    try {
      return await prisma.article.upsert({
        where: { slug },
        update: { title, excerpt, body, category, coverUrl, published: Boolean(input.published) && !hasSchedule, scheduledAt: hasSchedule ? scheduledAt : null },
        create: { slug, title, excerpt, body, category, coverUrl, published: Boolean(input.published) && !hasSchedule, scheduledAt: hasSchedule ? scheduledAt : null }
      });
    } catch {
      return null;
    }
  }

  return null;
}
