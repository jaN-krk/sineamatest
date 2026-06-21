export function SimplePage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="container py-14">
      <div className="max-w-4xl rounded-[28px] border border-black/6 bg-white p-6 shadow-[0_18px_55px_rgba(17,17,17,0.07)] dark:border-white/10 dark:bg-[#0B0B0B] md:p-9">
        <h1 className="text-4xl font-black tracking-tight md:text-5xl">{title}</h1>
        <div className="mt-7 space-y-5 leading-7 text-muted-foreground [&_h2]:pt-4 [&_h2]:text-2xl [&_h2]:font-black [&_h2]:tracking-[-0.03em] [&_h2]:text-foreground">
          {children}
        </div>
      </div>
    </section>
  );
}
