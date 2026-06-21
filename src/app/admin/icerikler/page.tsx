import { AdminContentForm } from "@/components/admin-content-form";
import { AdminShell } from "@/components/admin-shell";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { allMovies } from "@/lib/demo-data";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

async function latestMovies() {
  if (!process.env.DATABASE_URL) {
    return allMovies.slice(0, 8).map((movie) => ({ id: movie.slug, title: movie.title, releaseYear: movie.year }));
  }

  try {
    return await prisma.movie.findMany({ orderBy: { createdAt: "desc" }, take: 8 });
  } catch {
    return allMovies.slice(0, 8).map((movie) => ({ id: movie.slug, title: movie.title, releaseYear: movie.year }));
  }
}

export default async function AdminContentPage() {
  const movies = await latestMovies();
  return (
    <AdminShell title="İçerik Yönetimi">
      <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
        <Card>
          <CardHeader><CardTitle>Son İçerikler</CardTitle></CardHeader>
          <CardContent className="divide-y">
            {movies.map((movie) => (
              <div key={movie.id} className="flex items-center justify-between py-3 text-sm">
                <span className="font-semibold">{movie.title}</span>
                <span className="text-muted-foreground">{movie.releaseYear}</span>
              </div>
            ))}
          </CardContent>
        </Card>
        <AdminContentForm />
      </div>
    </AdminShell>
  );
}
