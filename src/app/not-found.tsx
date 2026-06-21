import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="container flex min-h-[60vh] flex-col items-center justify-center text-center">
      <p className="text-sm font-bold text-primary">404</p>
      <h1 className="mt-3 text-4xl font-black">Bu sahne kesilmiş görünüyor</h1>
      <p className="mt-3 max-w-md text-muted-foreground">
        Aradığınız sayfa taşınmış, yayından kalkmış veya henüz oluşturulmamış olabilir.
      </p>
      <Button asChild className="mt-6">
        <Link href="/">Ana sayfaya dön</Link>
      </Button>
    </section>
  );
}
