"use client";

import { Button } from "@/components/ui/button";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <section className="container flex min-h-[60vh] flex-col items-center justify-center text-center">
      <p className="text-sm font-bold text-primary">500</p>
      <h1 className="mt-3 text-4xl font-black">Bir şeyler ters gitti</h1>
      <p className="mt-3 max-w-md text-muted-foreground">
        Hassas hata detayı göstermiyoruz. Sayfayı tekrar yükleyerek deneyebilirsiniz.
      </p>
      <Button className="mt-6" onClick={reset}>
        Tekrar dene
      </Button>
    </section>
  );
}
