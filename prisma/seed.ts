import bcrypt from "bcryptjs";
import { PrismaClient } from "@prisma/client";
import { allMovies, articles, genres, people, platforms, series, watchOrders } from "../src/lib/demo-data";

const prisma = new PrismaClient();

async function main() {
  const adminPassword = await bcrypt.hash("Admin12345!", 12);
  const userPassword = await bcrypt.hash("User12345!", 12);

  await prisma.user.upsert({
    where: { email: "admin@cinescope.local" },
    update: { role: "admin" },
    create: {
      name: "Demo Admin",
      email: "admin@cinescope.local",
      passwordHash: adminPassword,
      role: "admin"
    }
  });

  await prisma.user.upsert({
    where: { email: "user@cinescope.local" },
    update: {},
    create: {
      name: "Demo Kullanıcı",
      email: "user@cinescope.local",
      passwordHash: userPassword,
      role: "user"
    }
  });

  for (const genre of genres) {
    await prisma.genre.upsert({
      where: { slug: slug(genre) },
      update: {},
      create: { slug: slug(genre), name: genre }
    });
  }

  for (const platform of platforms) {
    await prisma.platform.upsert({
      where: { slug: slug(platform) },
      update: {},
      create: { slug: slug(platform), name: platform, website: "https://example.com" }
    });
  }

  for (const person of people) {
    await prisma.person.upsert({
      where: { slug: person.slug },
      update: {},
      create: {
        slug: person.slug,
        name: person.name,
        biography: person.bio,
        imageUrl: person.image,
        country: person.country
      }
    });
  }

  for (const movie of allMovies) {
    const created = await prisma.movie.upsert({
      where: { slug: movie.slug },
      update: {
        title: movie.title,
        shortDescription: movie.summary,
        longDescription: movie.longDescription
      },
      create: {
        slug: movie.slug,
        title: movie.title,
        originalTitle: movie.originalTitle,
        shortDescription: movie.summary,
        longDescription: movie.longDescription,
        posterUrl: movie.poster,
        backdropUrl: movie.backdrop,
        imageLicense: movie.imageLicense,
        releaseYear: movie.year,
        runtimeMinutes: movie.runtime,
        country: movie.country,
        language: movie.language,
        ageRating: movie.ageRating,
        platformInfo: movie.platforms.join(", "),
        userScore: movie.rating,
        editorScore: movie.editorRating,
        externalScore: movie.rating,
        externalScoreSource: "TMDb/IMDb alanı",
        hasPostCreditScene: movie.hasPostCreditScene,
        familyFriendly: movie.familyFriendly,
        childFriendly: movie.childFriendly,
        violenceLevel: movie.contentLevels.violence,
        horrorLevel: movie.contentLevels.horror,
        sexualityLevel: movie.contentLevels.sexuality,
        profanityLevel: movie.contentLevels.profanity,
        featured: movie.slug === "baslangic",
        popularToday: movie.rating >= 8
      }
    });

    await prisma.endingExplanation.upsert({
      where: { movieId: created.id },
      update: {},
      create: {
        movieId: created.id,
        title: `${movie.title} sonu ne demek?`,
        body: `${movie.title} finali karakter motivasyonu ve ana tema üzerinden açıklanır.`,
        faq: [
          { question: "Spoiler var mı?", answer: "Evet, final açıklaması spoiler içerir." },
          { question: "Kredi sonrası sahne var mı?", answer: movie.hasPostCreditScene ? "Var." : "Yok." }
        ]
      }
    });

    if (movie.slug.length % 2 === 0) {
      await prisma.trueStoryComparison.upsert({
        where: { movieId: created.id },
        update: {},
        create: {
          movieId: created.id,
          title: `${movie.title} gerçek hikaye mi?`,
          body: "Filmdeki olaylar gerçek dünya temalarıyla karşılaştırılır; birebir doğruluk iddiası ayrıca kaynaklandırılmalıdır.",
          facts: [{ label: "Kaynak kontrolü", value: "Editör incelemesi gerekir." }]
        }
      });
    }

    await prisma.filmingLocation.createMany({
      data: [
        { movieId: created.id, name: "Ana çekim platosu", country: movie.country, notes: "Atmosferi kuran ana mekan." }
      ],
      skipDuplicates: true
    });
  }

  for (const item of series) {
    await prisma.series.upsert({
      where: { slug: item.slug },
      update: {},
      create: {
        slug: item.slug,
        title: item.title,
        originalTitle: item.originalTitle,
        shortDescription: item.summary,
        longDescription: item.longDescription,
        posterUrl: item.poster,
        backdropUrl: item.backdrop,
        imageLicense: item.imageLicense,
        releaseYear: item.year,
        country: item.country,
        language: item.language,
        ageRating: item.ageRating,
        platformInfo: item.platforms.join(", "),
        userScore: item.rating,
        editorScore: item.editorRating,
        externalScore: item.rating,
        externalScoreSource: "TMDb/IMDb alanı",
        featured: item.slug === "stranger-things",
        popularToday: true,
        mediaType: item.type
      }
    });
  }

  for (const article of articles) {
    await prisma.article.upsert({
      where: { slug: article.slug },
      update: {},
      create: {
        slug: article.slug,
        title: article.title,
        excerpt: article.excerpt,
        body: `${article.title} için kısa cevap, detaylı açıklama, FAQ ve ilgili içerik bağlantıları.`,
        category: article.category,
        coverUrl: article.cover,
        published: true
      }
    });
  }

  for (const order of watchOrders) {
    await prisma.watchOrder.upsert({
      where: { slug: order.slug },
      update: {},
      create: {
        slug: order.slug,
        title: order.title,
        description: order.description
      }
    });
  }

  await prisma.siteSetting.upsert({
    where: { key: "general" },
    update: {},
    create: { key: "general", value: { siteName: "CineScope TR" }, maintenanceMode: false }
  });
}

function slug(input: string) {
  return input
    .toLocaleLowerCase("tr")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/ı/g, "i")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
