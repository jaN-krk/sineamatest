# CineScope TR

Next.js App Router, React, TypeScript, Tailwind CSS, shadcn tarzı UI bileşenleri, Prisma ve Auth.js/NextAuth ile hazırlanmış SEO odaklı film/dizi platformu.

## Özellikler

- Film, dizi, anime, belgesel katalogları
- Programmatic SEO sayfaları: final açıklaması, gerçek hikaye, çekim yerleri, benzerleri, oyuncular, karakterler, izleme sırası
- Dinamik metadata, OpenGraph, Twitter Card, JSON-LD, sitemap, robots ve RSS
- Email/şifre kayıt ve giriş
- Rol tabanlı admin/editor koruması
- Admin dashboard, içerik ekleme, kullanıcı/yorum/SEO/ayar ekranları
- Prisma PostgreSQL şeması ve seed verisi
- TMDb API key verilirse canlı film/dizi/oyuncu/fragman verisi çekmek için import yardımcı komutu
- Demo admin: `admin@cinescope.local` / `Admin12345!`
- Demo kullanıcı: `user@cinescope.local` / `User12345!`

## Kurulum

```bash
npm install
cp .env.example .env
npm run prisma:generate
npm run prisma:migrate
npm run prisma:seed
npm run dev
```

TMDb verisi denemek için `.env` içine `TMDB_API_KEY` veya `TMDB_API_READ_ACCESS_TOKEN`
ekleyin:

```bash
npm run import:tmdb -- "Inception" "Wednesday"
```

PostgreSQL bağlantısını `.env` içindeki `DATABASE_URL` ile ayarlayın. Supabase PostgreSQL kullanırken Supabase bağlantı URL'sini aynı değişkene yazabilirsiniz.

## Komutlar

```bash
npm run dev
npm run build
npm run lint
npm run prisma:migrate
npm run prisma:seed
```

## Güvenlik Notları

- Kullanıcı şifreleri bcrypt ile hashlenir.
- Admin route'ları middleware ile role-based access control kullanır.
- Yorumlar HTML kabul etmeyecek şekilde sanitize edilir.
- Register/comment API'lerinde basit in-memory rate limit bulunur.
- Fragman alanı modelde resmi YouTube URL saklamaya uygundur; korsan yayın veya torrent linki yoktur.

## İçerik ve Lisans

Demo görsel URL'leri geliştirme içindir. Yayına çıkmadan önce her görsel için kaynak/lisans alanını doğrulayın ve gerekirse kendi lisanslı görsellerinizi Supabase Storage veya R2 üzerine taşıyın.
