import type { MetadataRoute } from "next";
import { getBlogArticles } from "@/lib/blog-service";
import { allMovies, people, series, watchOrders } from "@/lib/demo-data";
import { siteConfig } from "@/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const articles = await getBlogArticles();
  const staticRoutes = [
    "",
    "filmler",
    "diziler",
    "anime",
    "belgeseller",
    "populer",
    "vizyonda",
    "yakinda",
    "yeni-eklenenler",
    "blog",
    "hakkimizda",
    "iletisim",
    "gizlilik-politikasi",
    "kullanim-sartlari",
    "kvkk"
  ];

  const urls = [
    ...staticRoutes.map((route) => `/${route}`),
    ...allMovies.flatMap((movie) => [
      `/film/${movie.slug}`,
      `/film/${movie.slug}/sonu-ne-demek`,
      `/film/${movie.slug}/gercek-hikaye-mi`,
      `/film/${movie.slug}/nerede-cekildi`,
      `/film/${movie.slug}/benzerleri`,
      `/film/${movie.slug}/oyuncular`
    ]),
    ...series.flatMap((item) => [`/dizi/${item.slug}`, `/dizi/${item.slug}/karakterler`]),
    ...people.map((person) => `/${person.role === "Yönetmen" ? "yonetmen" : "oyuncu"}/${person.slug}`),
    ...watchOrders.map((order) => `/evren/${order.slug}/izleme-sirasi`),
    ...articles.map((article) => `/blog/${article.slug}`)
  ];

  return urls.map((url) => ({
    url: `${siteConfig.url}${url}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: url === "/" ? 1 : 0.7
  }));
}
