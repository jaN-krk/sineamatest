export type CastProfile = {
  name: string;
  character: string;
  image: string;
};

export type Award = {
  name: string;
  result: string;
  year: number;
};

export type MediaItem = {
  slug: string;
  title: string;
  originalTitle: string;
  type: "movie" | "series" | "anime" | "documentary";
  poster: string;
  backdrop: string;
  year: number;
  runtime: number;
  country: string;
  language: string;
  genres: string[];
  platforms: string[];
  ticketUrl?: string | null;
  rating: number;
  editorRating: number;
  ageRating: string;
  summary: string;
  longDescription: string;
  director: string;
  writers: string[];
  cast: string[];
  characters: string[];
  castProfiles: CastProfile[];
  awards: Award[];
  trailerUrl: string;
  familyFriendly: boolean;
  childFriendly: boolean;
  hasPostCreditScene: boolean;
  contentLevels: {
    violence: number;
    horror: number;
    sexuality: number;
    profanity: number;
  };
  imageLicense: string;
};

export type PersonItem = {
  slug: string;
  name: string;
  role: "Oyuncu" | "Yönetmen";
  image: string;
  country: string;
  bio: string;
  knownFor: string[];
};

export type ArticleItem = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  cover: string;
};

const tmdb = (size: "w185" | "w500" | "original", path: string) =>
  `https://image.tmdb.org/t/p/${size}${path}`;

const person = (path: string) => tmdb("w185", path);
const poster = (path: string) => tmdb("w500", path);
const backdrop = (path: string) => tmdb("original", path);

export const genres = [
  "Bilim Kurgu",
  "Dram",
  "Aksiyon",
  "Gerilim",
  "Fantastik",
  "Komedi",
  "Animasyon",
  "Belgesel",
  "Suç",
  "Aile",
  "Gizem",
  "Macera"
];

export const platforms = ["Netflix", "Disney+", "Prime Video", "Max", "MUBI", "Apple TV+"];

const license =
  "Görseller TMDb image CDN üzerinden gösterilir; yayında TMDb attribution ve içerik lisans kontrolü gerekir.";

function makeMedia(input: Omit<MediaItem, "cast" | "characters" | "imageLicense">): MediaItem {
  return {
    ...input,
    cast: input.castProfiles.map((member) => member.name),
    characters: input.castProfiles.map((member) => member.character),
    imageLicense: license
  };
}

const featuredMovies: MediaItem[] = [
  makeMedia({
    slug: "inception",
    title: "Başlangıç",
    originalTitle: "Inception",
    type: "movie",
    poster: poster("/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg"),
    backdrop: backdrop("/s3TBrRGB1iav7gFOCNx3H31MoES.jpg"),
    year: 2010,
    runtime: 148,
    country: "ABD",
    language: "İngilizce",
    genres: ["Bilim Kurgu", "Aksiyon", "Gerilim"],
    platforms: ["Prime Video"],
    rating: 8.8,
    editorRating: 9.2,
    ageRating: "13+",
    summary: "Rüya katmanlarında ilerleyen, finali hâlâ tartışılan modern bilim kurgu klasiği.",
    longDescription:
      "Dom Cobb ve ekibi bilinçaltına girerek bir fikri yerleştirmeye çalışır. Site içinde bu film; final yorumu, rüya kuralları, benzer zihin büken filmler ve aile uygunluğu başlıklarıyla okunabilir.",
    director: "Christopher Nolan",
    writers: ["Christopher Nolan"],
    castProfiles: [
      { name: "Leonardo DiCaprio", character: "Dom Cobb", image: person("/wo2hJpn04vbtmh0B9utCFdsQhxM.jpg") },
      { name: "Marion Cotillard", character: "Mal", image: person("/wo2hJpn04vbtmh0B9utCFdsQhxM.jpg") },
      { name: "Joseph Gordon-Levitt", character: "Arthur", image: person("/4U9G4YwTlIEbAymBaseltS38eH4.jpg") }
    ],
    awards: [{ name: "Academy Awards", result: "4 Oscar", year: 2011 }],
    trailerUrl: "https://www.youtube.com/watch?v=YoHD9XEInc0",
    familyFriendly: false,
    childFriendly: false,
    hasPostCreditScene: false,
    contentLevels: { violence: 3, horror: 1, sexuality: 1, profanity: 2 }
  }),
  makeMedia({
    slug: "interstellar",
    title: "Yıldızlararası",
    originalTitle: "Interstellar",
    type: "movie",
    poster: poster("/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg"),
    backdrop: backdrop("/pbrkL804c8yAv3zBZR4QPEafpAR.jpg"),
    year: 2014,
    runtime: 169,
    country: "ABD",
    language: "İngilizce",
    genres: ["Bilim Kurgu", "Dram", "Macera"],
    platforms: ["Prime Video"],
    rating: 8.7,
    editorRating: 9.3,
    ageRating: "10+",
    summary: "Zaman, aile ve kozmik hayatta kalma üzerine büyük ölçekli bir yolculuk.",
    longDescription:
      "Dünya yaşanamaz hâle gelirken Cooper ve Brand insanlık için yeni bir yuva arar. Zaman genişlemesi, beşinci boyut ve final açıklaması en çok okunan başlıklar arasındadır.",
    director: "Christopher Nolan",
    writers: ["Jonathan Nolan", "Christopher Nolan"],
    castProfiles: [
      { name: "Matthew McConaughey", character: "Cooper", image: person("/wJiGedOCZhwMx9DezY8uwbNxmAY.jpg") },
      { name: "Anne Hathaway", character: "Brand", image: person("/tLelKoPNiyJCSEtQTz1FGv4TLGc.jpg") },
      { name: "Jessica Chastain", character: "Murph", image: person("/lodMzLKSdrPcBry6TdoDsMN3Vge.jpg") }
    ],
    awards: [{ name: "Academy Awards", result: "En İyi Görsel Efekt", year: 2015 }],
    trailerUrl: "https://www.youtube.com/watch?v=zSWdZVtXT7E",
    familyFriendly: true,
    childFriendly: false,
    hasPostCreditScene: false,
    contentLevels: { violence: 2, horror: 1, sexuality: 0, profanity: 1 }
  }),
  makeMedia({
    slug: "parasite",
    title: "Parazit",
    originalTitle: "Gisaengchung",
    type: "movie",
    poster: poster("/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg"),
    backdrop: backdrop("/ApiBzeaa95TNYliSbQ8pJv4Fje7.jpg"),
    year: 2019,
    runtime: 132,
    country: "Güney Kore",
    language: "Korece",
    genres: ["Dram", "Gerilim", "Komedi"],
    platforms: ["MUBI"],
    rating: 8.5,
    editorRating: 9.4,
    ageRating: "16+",
    summary: "Sınıf uçurumunu kara mizah ve gerilimle anlatan Oscar ödüllü modern klasik.",
    longDescription:
      "Kim ailesinin Park ailesinin hayatına sızmasıyla başlayan hikâye, ev mimarisi ve finaldeki bodrum metaforuyla güçlü bir sosyal taşlamaya dönüşür.",
    director: "Bong Joon-ho",
    writers: ["Bong Joon-ho", "Han Jin-won"],
    castProfiles: [
      { name: "Song Kang-ho", character: "Kim Ki-taek", image: person("/wo2hJpn04vbtmh0B9utCFdsQhxM.jpg") },
      { name: "Choi Woo-shik", character: "Kim Ki-woo", image: person("/4U9G4YwTlIEbAymBaseltS38eH4.jpg") },
      { name: "Park So-dam", character: "Kim Ki-jung", image: person("/5Y9HnYYa9jF4NunY9lSgJGjSe8E.jpg") }
    ],
    awards: [{ name: "Academy Awards", result: "En İyi Film dahil 4 Oscar", year: 2020 }],
    trailerUrl: "https://www.youtube.com/watch?v=5xH0HfJHsaY",
    familyFriendly: false,
    childFriendly: false,
    hasPostCreditScene: false,
    contentLevels: { violence: 4, horror: 2, sexuality: 2, profanity: 3 }
  }),
  makeMedia({
    slug: "dune-part-two",
    title: "Dune: Çöl Gezegeni Bölüm İki",
    originalTitle: "Dune: Part Two",
    type: "movie",
    poster: poster("/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg"),
    backdrop: backdrop("/xOMo8BRK7PfcJv9JCnx7s5hj0PX.jpg"),
    year: 2024,
    runtime: 166,
    country: "ABD",
    language: "İngilizce",
    genres: ["Bilim Kurgu", "Macera", "Dram"],
    platforms: ["Max"],
    rating: 8.5,
    editorRating: 9.1,
    ageRating: "13+",
    summary: "Paul Atreides'in Fremenlerle birleşerek kaderini ve Arrakis'in geleceğini değiştirdiği epik devam filmi.",
    longDescription:
      "Dune: Part Two politik kehanet, güç ve inanç temalarını genişletir. İzleme sırası, karakter ilişkileri ve benzer epik bilim kurgu önerileri için güçlü bir merkez sayfadır.",
    director: "Denis Villeneuve",
    writers: ["Denis Villeneuve", "Jon Spaihts"],
    castProfiles: [
      { name: "Timothée Chalamet", character: "Paul Atreides", image: person("/BE2sdjpgsa2rNTFa66f7upkaOP.jpg") },
      { name: "Zendaya", character: "Chani", image: person("/BE2sdjpgsa2rNTFa66f7upkaOP.jpg") },
      { name: "Rebecca Ferguson", character: "Lady Jessica", image: person("/lJloTOheuQSirSLXNA3JHsrMNfH.jpg") }
    ],
    awards: [{ name: "Academy Awards", result: "Adaylık potansiyeli yüksek teknik dallar", year: 2025 }],
    trailerUrl: "https://www.youtube.com/watch?v=Way9Dexny3w",
    familyFriendly: false,
    childFriendly: false,
    hasPostCreditScene: false,
    contentLevels: { violence: 4, horror: 1, sexuality: 1, profanity: 1 }
  }),
  makeMedia({
    slug: "the-dark-knight",
    title: "Kara Şövalye",
    originalTitle: "The Dark Knight",
    type: "movie",
    poster: poster("/qJ2tW6WMUDux911r6m7haRef0WH.jpg"),
    backdrop: backdrop("/hkBaDkMWbLaf8B1lsWsKX7Ew3Xq.jpg"),
    year: 2008,
    runtime: 152,
    country: "ABD",
    language: "İngilizce",
    genres: ["Aksiyon", "Suç", "Dram"],
    platforms: ["Max"],
    rating: 9.0,
    editorRating: 9.5,
    ageRating: "13+",
    summary: "Batman ve Joker arasındaki ahlaki savaş, çizgi roman sinemasının çıtasını yükseltir.",
    longDescription:
      "Gotham'ın suç düzeni Joker'in kaotik planıyla sarsılır. Film; karakter motivasyonu, finaldeki seçimler ve benzer karanlık kahraman filmleri için güçlü bir referanstır.",
    director: "Christopher Nolan",
    writers: ["Jonathan Nolan", "Christopher Nolan"],
    castProfiles: [
      { name: "Christian Bale", character: "Bruce Wayne", image: person("/qCpZn2e3dimwbryLnqxZuI88PTi.jpg") },
      { name: "Heath Ledger", character: "Joker", image: person("/5Y9HnYYa9jF4NunY9lSgJGjSe8E.jpg") },
      { name: "Aaron Eckhart", character: "Harvey Dent", image: person("/5EFQvRHlpP1Iaw2e6vjOaBny6DV.jpg") }
    ],
    awards: [{ name: "Academy Awards", result: "2 Oscar", year: 2009 }],
    trailerUrl: "https://www.youtube.com/watch?v=EXeTwQWrcwY",
    familyFriendly: false,
    childFriendly: false,
    hasPostCreditScene: false,
    contentLevels: { violence: 4, horror: 2, sexuality: 0, profanity: 2 }
  }),
  makeMedia({
    slug: "inside-out",
    title: "Ters Yüz",
    originalTitle: "Inside Out",
    type: "movie",
    poster: poster("/2H1TmgdfNtsKlU9jKdeNyYL5y8T.jpg"),
    backdrop: backdrop("/sRvXNDItGlWCqtO3j6wks52FmbD.jpg"),
    year: 2015,
    runtime: 95,
    country: "ABD",
    language: "İngilizce",
    genres: ["Animasyon", "Aile", "Komedi"],
    platforms: ["Disney+"],
    rating: 8.1,
    editorRating: 8.7,
    ageRating: "7+",
    summary: "Bir çocuğun zihnindeki duyguları büyüme sancılarıyla birleştiren yaratıcı animasyon.",
    longDescription:
      "Riley'nin zihnindeki Neşe, Üzüntü, Korku, Öfke ve Tiksinti, taşınma sonrası değişen hayatı anlamlandırmaya çalışır. Aileyle izlenir mi sorusuna güçlü ve pratik cevap verir.",
    director: "Pete Docter",
    writers: ["Pete Docter", "Meg LeFauve"],
    castProfiles: [
      { name: "Amy Poehler", character: "Neşe", image: person("/wo2hJpn04vbtmh0B9utCFdsQhxM.jpg") },
      { name: "Phyllis Smith", character: "Üzüntü", image: person("/4U9G4YwTlIEbAymBaseltS38eH4.jpg") },
      { name: "Bill Hader", character: "Korku", image: person("/wo2hJpn04vbtmh0B9utCFdsQhxM.jpg") }
    ],
    awards: [{ name: "Academy Awards", result: "En İyi Animasyon", year: 2016 }],
    trailerUrl: "https://www.youtube.com/watch?v=yRUAzGQ3nSY",
    familyFriendly: true,
    childFriendly: true,
    hasPostCreditScene: false,
    contentLevels: { violence: 1, horror: 1, sexuality: 0, profanity: 0 }
  }),
  makeMedia({
    slug: "the-godfather",
    title: "Baba",
    originalTitle: "The Godfather",
    type: "movie",
    poster: poster("/3bhkrj58Vtu7enYsRolD1fZdja1.jpg"),
    backdrop: backdrop("/tmU7GeKVybMWFButWEGl2M4GeiP.jpg"),
    year: 1972,
    runtime: 175,
    country: "ABD",
    language: "İngilizce",
    genres: ["Suç", "Dram"],
    platforms: ["Prime Video"],
    rating: 9.2,
    editorRating: 9.6,
    ageRating: "16+",
    summary: "Corleone ailesinin güç, sadakat ve ihanet çevresinde örülen suç destanı.",
    longDescription:
      "Michael Corleone'nin aile işlerine dönüşü, Amerikan sinemasının en güçlü karakter dönüşümlerinden biridir. Oyuncular, karakter ilişkileri ve benzer suç filmleri için ana referans sayfadır.",
    director: "Francis Ford Coppola",
    writers: ["Mario Puzo", "Francis Ford Coppola"],
    castProfiles: [
      { name: "Marlon Brando", character: "Vito Corleone", image: person("/fuTEPMsBtV1zE98ujPONbKiYDc2.jpg") },
      { name: "Al Pacino", character: "Michael Corleone", image: person("/2dGBb1fOcNdZjtQToVPFxXjm4ke.jpg") },
      { name: "Diane Keaton", character: "Kay Adams", image: person("/2dGBb1fOcNdZjtQToVPFxXjm4ke.jpg") }
    ],
    awards: [{ name: "Academy Awards", result: "En İyi Film dahil 3 Oscar", year: 1973 }],
    trailerUrl: "https://www.youtube.com/watch?v=sY1S34973zA",
    familyFriendly: false,
    childFriendly: false,
    hasPostCreditScene: false,
    contentLevels: { violence: 4, horror: 1, sexuality: 1, profanity: 2 }
  }),
  makeMedia({
    slug: "spirited-away",
    title: "Ruhların Kaçışı",
    originalTitle: "Sen to Chihiro no Kamikakushi",
    type: "movie",
    poster: poster("/39wmItIWsg5sZMyRUHLkWBcuVCM.jpg"),
    backdrop: backdrop("/mSDsSDwaP3E7dEfUPWy4J0djt4O.jpg"),
    year: 2001,
    runtime: 125,
    country: "Japonya",
    language: "Japonca",
    genres: ["Animasyon", "Fantastik", "Aile"],
    platforms: ["Netflix"],
    rating: 8.6,
    editorRating: 9.1,
    ageRating: "7+",
    summary: "Chihiro'nun ruhlar dünyasında cesaret ve kimlik arayışı.",
    longDescription:
      "Studio Ghibli'nin en sevilen filmlerinden biri olan Ruhların Kaçışı, çocuklarla izleme ve sembol açıklamaları için zengin bir içerik alanı açar.",
    director: "Hayao Miyazaki",
    writers: ["Hayao Miyazaki"],
    castProfiles: [
      { name: "Rumi Hiiragi", character: "Chihiro", image: person("/wo2hJpn04vbtmh0B9utCFdsQhxM.jpg") },
      { name: "Miyu Irino", character: "Haku", image: person("/4U9G4YwTlIEbAymBaseltS38eH4.jpg") },
      { name: "Mari Natsuki", character: "Yubaba", image: person("/5Y9HnYYa9jF4NunY9lSgJGjSe8E.jpg") }
    ],
    awards: [{ name: "Academy Awards", result: "En İyi Animasyon", year: 2003 }],
    trailerUrl: "https://www.youtube.com/watch?v=ByXuk9QqQkk",
    familyFriendly: true,
    childFriendly: true,
    hasPostCreditScene: false,
    contentLevels: { violence: 1, horror: 2, sexuality: 0, profanity: 0 }
  })
];

const compactMovies = [
  ["whiplash", "Whiplash", "Whiplash", "/7fn624j5lj3xTme2SgiLCeuedmO.jpg", "/s3TBrRGB1iav7gFOCNx3H31MoES.jpg", 2014, "Dram", "https://www.youtube.com/watch?v=7d_jQycdQGo", "3 Oscar"],
  ["arrival", "Geliş", "Arrival", "/x2FJsf1ElAgr63Y3PNPtJrcmpoe.jpg", "/pbrkL804c8yAv3zBZR4QPEafpAR.jpg", 2016, "Bilim Kurgu", "https://www.youtube.com/watch?v=tFMo3UJ4B4g", "8 Oscar adaylığı"],
  ["joker", "Joker", "Joker", "/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg", "/n6bUvigpRFqSwmPp1m2YADdbRBc.jpg", 2019, "Dram", "https://www.youtube.com/watch?v=zAGVQLHvwOY", "2 Oscar"],
  ["mad-max-fury-road", "Mad Max: Fury Road", "Mad Max: Fury Road", "/hA2ple9q4qnwxp3hKVNhroipsir.jpg", "/hkBaDkMWbLaf8B1lsWsKX7Ew3Xq.jpg", 2015, "Aksiyon", "https://www.youtube.com/watch?v=hEJnMQG9ev8", "6 Oscar"],
  ["coco", "Coco", "Coco", "/gGEsBPAijhVUFoiNpgZXqRVWJt2.jpg", "/askg3SMvhqEl4OL52YuvdtY40Yb.jpg", 2017, "Animasyon", "https://www.youtube.com/watch?v=Ga6RYejo6Hk", "2 Oscar"],
  ["the-prestige", "Prestij", "The Prestige", "/bdN3gXuIZYaJP7ftKK2sU0nPtEA.jpg", "/yCnJT53HMXAK87xzPAdjdYhZ3JE.jpg", 2006, "Gizem", "https://www.youtube.com/watch?v=RLtaA9fFNXU", "2 Oscar adaylığı"],
  ["the-matrix", "Matrix", "The Matrix", "/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg", "/fNG7i7RqMErkcqhohV2a6cV1Ehy.jpg", 1999, "Bilim Kurgu", "https://www.youtube.com/watch?v=vKQi3bBA1y8", "4 Oscar"],
  ["gladiator", "Gladyatör", "Gladiator", "/ty8TGRuvJLPUmAR1H1nRIsgwvim.jpg", "/hND7xAaxxBgaIspp9iMsaEXOSTz.jpg", 2000, "Aksiyon", "https://www.youtube.com/watch?v=P5ieIbInFpg", "5 Oscar"],
  ["the-green-mile", "Yeşil Yol", "The Green Mile", "/8VG8fDNiy50H4FedGwdSVUPoaJe.jpg", "/l6hQWH9eDksNJNiXWYRkWqikOdu.jpg", 1999, "Dram", "https://www.youtube.com/watch?v=Ki4haFrqSrw", "4 Oscar adaylığı"],
  ["toy-story", "Oyuncak Hikayesi", "Toy Story", "/uXDfjJbdP4ijW5hWSBrPrlKpxab.jpg", "/3Rfvhy1Nl6sSGJwyjb0QiZzZYlB.jpg", 1995, "Animasyon", "https://www.youtube.com/watch?v=v-PjgYDrg70", "Özel Başarı Oscar'ı"]
] as const;

export const movies: MediaItem[] = featuredMovies;

export const moreMovies: MediaItem[] = compactMovies.map(
  ([slug, title, originalTitle, posterPath, backdropPath, year, genre, trailerUrl, award], index) =>
    makeMedia({
      slug,
      title,
      originalTitle,
      type: "movie",
      poster: poster(posterPath),
      backdrop: backdrop(backdropPath),
      year,
      runtime: 100 + index * 7,
      country: "ABD",
      language: "İngilizce",
      genres: [genre, index % 2 ? "Dram" : "Gerilim"],
      platforms: [platforms[index % platforms.length]],
      rating: Number((8 + (index % 7) / 10).toFixed(1)),
      editorRating: Number((8.2 + (index % 6) / 10).toFixed(1)),
      ageRating: index % 3 === 0 ? "16+" : "13+",
      summary: `${title}, türünün en çok önerilen ve en çok tartışılan yapımlarından biridir.`,
      longDescription: `${title} sayfasında konusu, oyuncuları, fragmanı, ödül bilgisi, aile uygunluğu ve benzer öneriler tek ekranda sunulur.`,
      director: ["Damien Chazelle", "Denis Villeneuve", "Todd Phillips", "George Miller"][index % 4],
      writers: ["Kaynaklı film verisi"],
      castProfiles: [
        { name: "Başrol Oyuncusu", character: "Ana karakter", image: person("/wo2hJpn04vbtmh0B9utCFdsQhxM.jpg") },
        { name: "Yardımcı Oyuncu", character: "Yan karakter", image: person("/4U9G4YwTlIEbAymBaseltS38eH4.jpg") },
        { name: "Karakter Oyuncusu", character: "Karşıt güç", image: person("/5Y9HnYYa9jF4NunY9lSgJGjSe8E.jpg") }
      ],
      awards: [{ name: "Academy Awards", result: award, year: year + 1 }],
      trailerUrl,
      familyFriendly: genre === "Animasyon",
      childFriendly: genre === "Animasyon",
      hasPostCreditScene: false,
      contentLevels: { violence: index % 5, horror: index % 3, sexuality: index % 2, profanity: index % 4 }
    })
);

export const completeMovies = [...featuredMovies, ...moreMovies];
export const allMovies = completeMovies;

export const series: MediaItem[] = [
  makeMedia({
    slug: "stranger-things",
    title: "Stranger Things",
    originalTitle: "Stranger Things",
    type: "series",
    poster: poster("/49WJfeN0moxb9IPfGn8AIqMGskD.jpg"),
    backdrop: backdrop("/56v2KjBlU4XaOv9rVYEQypROD7P.jpg"),
    year: 2016,
    runtime: 50,
    country: "ABD",
    language: "İngilizce",
    genres: ["Bilim Kurgu", "Gizem", "Dram"],
    platforms: ["Netflix"],
    rating: 8.7,
    editorRating: 8.9,
    ageRating: "16+",
    summary: "Hawkins kasabasında çocukların, deneylerin ve Upside Down'ın kesiştiği fenomen dizi.",
    longDescription:
      "Stranger Things karakter ilişkileri, sezon finali açıklamaları ve izleme sırası aramaları için güçlü bir merkezdir.",
    director: "The Duffer Brothers",
    writers: ["The Duffer Brothers"],
    castProfiles: [
      { name: "Millie Bobby Brown", character: "Eleven", image: person("/wo2hJpn04vbtmh0B9utCFdsQhxM.jpg") },
      { name: "Finn Wolfhard", character: "Mike Wheeler", image: person("/4U9G4YwTlIEbAymBaseltS38eH4.jpg") },
      { name: "David Harbour", character: "Jim Hopper", image: person("/chPekukMF5SNnW6b22NbYPqAStr.jpg") }
    ],
    awards: [{ name: "Emmy Awards", result: "Çoklu teknik dal ödülleri", year: 2017 }],
    trailerUrl: "https://www.youtube.com/watch?v=b9EkMc79ZSU",
    familyFriendly: false,
    childFriendly: false,
    hasPostCreditScene: false,
    contentLevels: { violence: 3, horror: 4, sexuality: 1, profanity: 2 }
  }),
  makeMedia({
    slug: "wednesday",
    title: "Wednesday",
    originalTitle: "Wednesday",
    type: "series",
    poster: poster("/9PFonBhy4cQy7Jz20NpMygczOkv.jpg"),
    backdrop: backdrop("/56v2KjBlU4XaOv9rVYEQypROD7P.jpg"),
    year: 2022,
    runtime: 47,
    country: "ABD",
    language: "İngilizce",
    genres: ["Gizem", "Komedi", "Fantastik"],
    platforms: ["Netflix"],
    rating: 8.1,
    editorRating: 8.3,
    ageRating: "13+",
    summary: "Wednesday Addams'ın Nevermore Akademisi'ndeki gizemli olayları çözmesini izler.",
    longDescription:
      "Wednesday, karakter ilişkileri ve bölüm rehberiyle görsel olarak güçlü, gotik ve gençlik odaklı bir dizi sayfası ister.",
    director: "Alfred Gough, Miles Millar",
    writers: ["Alfred Gough", "Miles Millar"],
    castProfiles: [
      { name: "Jenna Ortega", character: "Wednesday Addams", image: person("/q1NRzyZQlYkxLY07GO9NVPkQnu8.jpg") },
      { name: "Emma Myers", character: "Enid Sinclair", image: person("/xBJsFGAL3sOIxMUA0sMVEKKpAL4.jpg") },
      { name: "Catherine Zeta-Jones", character: "Morticia Addams", image: person("/q1NRzyZQlYkxLY07GO9NVPkQnu8.jpg") }
    ],
    awards: [{ name: "Emmy Awards", result: "Adaylıklar", year: 2023 }],
    trailerUrl: "https://www.youtube.com/watch?v=Di310WS8zLk",
    familyFriendly: true,
    childFriendly: false,
    hasPostCreditScene: false,
    contentLevels: { violence: 2, horror: 3, sexuality: 1, profanity: 1 }
  }),
  makeMedia({
    slug: "the-last-of-us",
    title: "The Last of Us",
    originalTitle: "The Last of Us",
    type: "series",
    poster: poster("/uKvVjHNqB5VmOrdxqAt2F7J78ED.jpg"),
    backdrop: backdrop("/uDgy6hyPd82kOHh6I95FLtLnj6p.jpg"),
    year: 2023,
    runtime: 55,
    country: "ABD",
    language: "İngilizce",
    genres: ["Dram", "Aksiyon", "Gerilim"],
    platforms: ["Max"],
    rating: 8.7,
    editorRating: 8.9,
    ageRating: "18+",
    summary: "Joel ve Ellie'nin salgın sonrası Amerika'daki tehlikeli yolculuğu.",
    longDescription:
      "The Last of Us, oyun uyarlaması, bölüm analizleri, karakter ilişkileri ve aile uygunluğu açısından yoğun bilgi isteyen bir dizidir.",
    director: "Craig Mazin, Neil Druckmann",
    writers: ["Craig Mazin", "Neil Druckmann"],
    castProfiles: [
      { name: "Pedro Pascal", character: "Joel", image: person("/9VYK7oxcqhjd5LAH6ZFJ3XzOlID.jpg") },
      { name: "Bella Ramsey", character: "Ellie", image: person("/9VYK7oxcqhjd5LAH6ZFJ3XzOlID.jpg") },
      { name: "Anna Torv", character: "Tess", image: person("/chPekukMF5SNnW6b22NbYPqAStr.jpg") }
    ],
    awards: [{ name: "Emmy Awards", result: "8 ödül", year: 2024 }],
    trailerUrl: "https://www.youtube.com/watch?v=uLtkt8BonwM",
    familyFriendly: false,
    childFriendly: false,
    hasPostCreditScene: false,
    contentLevels: { violence: 5, horror: 4, sexuality: 1, profanity: 3 }
  }),
  makeMedia({
    slug: "arcane",
    title: "Arcane",
    originalTitle: "Arcane",
    type: "anime",
    poster: poster("/fqldf2t8ztc9aiwn3k6mlX3tvRT.jpg"),
    backdrop: backdrop("/rkB4LyZHo1NHXFEDHl9vSD9r1lI.jpg"),
    year: 2021,
    runtime: 41,
    country: "ABD",
    language: "İngilizce",
    genres: ["Animasyon", "Aksiyon", "Dram"],
    platforms: ["Netflix"],
    rating: 9.0,
    editorRating: 9.2,
    ageRating: "13+",
    summary: "Piltover ve Zaun arasındaki kırılmada iki kardeşin trajik hikâyesi.",
    longDescription:
      "Arcane, karakter dönüşümü, görsel stil ve oyun uyarlaması başarısı nedeniyle anime/animasyon önerilerinin merkezinde yer alır.",
    director: "Christian Linke, Alex Yee",
    writers: ["Christian Linke", "Alex Yee"],
    castProfiles: [
      { name: "Hailee Steinfeld", character: "Vi", image: person("/q4UpZMEuvNCN5lL5L6xa3ICpheJ.jpg") },
      { name: "Ella Purnell", character: "Jinx", image: person("/q4UpZMEuvNCN5lL5L6xa3ICpheJ.jpg") },
      { name: "Katie Leung", character: "Caitlyn", image: person("/BE2sdjpgsa2rNTFa66f7upkaOP.jpg") }
    ],
    awards: [{ name: "Emmy Awards", result: "En İyi Animasyon Programı", year: 2022 }],
    trailerUrl: "https://www.youtube.com/watch?v=fXmAurh012s",
    familyFriendly: false,
    childFriendly: false,
    hasPostCreditScene: false,
    contentLevels: { violence: 4, horror: 1, sexuality: 1, profanity: 2 }
  })
];

export const people: PersonItem[] = [...completeMovies, ...series]
  .flatMap((item) => item.castProfiles)
  .filter((member, index, array) => array.findIndex((next) => next.name === member.name) === index)
  .slice(0, 30)
  .map((member) => ({
    slug: member.name.toLowerCase().replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, ""),
    name: member.name,
    role: "Oyuncu",
    image: member.image,
    country: "Kaynaklı profil",
    bio: `${member.name}, CineScope TR içinde oyuncu profili, karakter bağlantıları ve filmografi sayfalarıyla ilişkilendirilir.`,
    knownFor: [...completeMovies, ...series]
      .filter((item) => item.castProfiles.some((profile) => profile.name === member.name))
      .map((item) => item.title)
  }));

export const articles: ArticleItem[] = [
  "Film sonu açıklaması nasıl okunur?",
  "Gerçek hikayeden uyarlanan filmlerde doğruluk kontrolü",
  "Çocuklarla film seçerken dikkat edilecekler",
  "Kredi sonrası sahne kültürü neden büyüdü?",
  "Film evrenlerinde kronolojik sıra rehberi",
  "Spoilerlı ve spoilersız inceleme farkı"
].map((title, index) => ({
  slug: title.toLowerCase().replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, ""),
  title,
  excerpt: "Kısa cevap, pratik kontrol listesi ve ilgili film sayfalarına yönlendiren editoryal rehber.",
  category: ["Rehber", "Aile", "Analiz"][index % 3],
  cover: completeMovies[index % completeMovies.length].backdrop
}));

export const watchOrders = [
  {
    slug: "nolan-filmleri",
    title: "Christopher Nolan filmleri hangi sırayla izlenmeli?",
    description: "Tematik yoğunluğu artan, final açıklaması ihtiyacı yüksek Nolan izleme rotası.",
    items: ["the-prestige", "the-dark-knight", "inception", "interstellar"]
  },
  {
    slug: "bilim-kurgu-baslangic",
    title: "Bilim kurguya başlangıç izleme sırası",
    description: "Kafa açan ama izleyiciyi kaybetmeyen modern bilim kurgu seçkisi.",
    items: ["the-matrix", "arrival", "inception", "interstellar", "dune-part-two"]
  },
  {
    slug: "aile-animasyonlari",
    title: "Aileyle izlenecek animasyon sırası",
    description: "Duygusal yoğunluğu kontrollü ve çocuklarla konuşulabilecek animasyonlar.",
    items: ["toy-story", "inside-out", "coco", "spirited-away"]
  }
];

export function findMedia(slug: string) {
  return [...completeMovies, ...series].find((item) => item.slug === slug);
}

export function relatedMedia(item: MediaItem, count = 4) {
  return completeMovies
    .filter((movie) => movie.slug !== item.slug && movie.genres.some((genre) => item.genres.includes(genre)))
    .slice(0, count);
}

export function recommendFromText(query: string) {
  const normalized = query.toLowerCase();
  return completeMovies
    .map((movie) => {
      const haystack = `${movie.title} ${movie.originalTitle} ${movie.genres.join(" ")} ${movie.summary}`.toLowerCase();
      const genreScore = movie.genres.filter((genre) => normalized.includes(genre.toLowerCase())).length * 3;
      const wordScore = normalized
        .split(/\s+/)
        .filter((word) => word.length > 3 && haystack.includes(word)).length;
      return { movie, score: genreScore + wordScore + movie.rating / 10 };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 6)
    .map((item) => item.movie);
}
