import { Bell, Bookmark, UserCircle } from "lucide-react";
import Link from "next/link";
import { auth } from "@/auth";
import { MobileBottomNav } from "@/components/mobile-bottom-nav";
import { MobileMenu } from "@/components/mobile-menu";
import { NavbarMegaMenu } from "@/components/navbar-mega-menu";
import { SearchModal } from "@/components/search-modal";
import { Button } from "@/components/ui/button";

const primaryNav = [
  ["Filmler", "/filmler"],
  ["Diziler", "/diziler"],
  ["Vizyonda", "/vizyonda"],
  ["Yak\u0131nda", "/yakinda"],
  ["Listeler", "/kullanici-listeleri"],
  ["Blog", "/blog"]
] as const;

export async function Navbar() {
  const session = await auth();
  const profileHref = session?.user ? (session.user.role === "admin" ? "/admin" : "/profil") : "/giris";

  return (
    <>
      <header className="site-header fixed inset-x-0 top-0 z-[70] text-white">
        <div className="mx-auto mt-3 flex h-[62px] w-[calc(100%-24px)] max-w-[1580px] items-center justify-between gap-4 rounded-full border border-black/30 bg-black/80 px-4 shadow-[0_18px_55px_rgba(0,0,0,0.32)] backdrop-blur-xl sm:px-5 xl:px-7">
          <Link href="/" className="rounded-md text-[23px] font-black tracking-[-0.03em] text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)] outline-none ring-0 focus:outline-none focus-visible:outline-none">
            Cine<span className="text-primary">Scope</span>
          </Link>

          <nav className="hidden items-center gap-1 rounded-full bg-black/20 px-1 py-1 text-[13px] font-bold lg:flex">
            <NavbarMegaMenu />
            {primaryNav.map(([label, href]) => (
              <Link key={`${label}-${href}`} href={href} className="rounded-full px-4 py-2.5 text-white/92 drop-shadow-[0_1px_10px_rgba(0,0,0,0.35)] transition hover:bg-primary/20 hover:text-white">
                {label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <SearchModal />
            <MobileMenu />
            <Button asChild size="icon" variant="ghost" aria-label="Bildirimler" title="Bildirimler" className="hidden rounded-full text-white hover:bg-white/10 hover:text-white sm:inline-flex">
              <Link href={profileHref}>
                <Bell className="h-5 w-5" />
              </Link>
            </Button>
            <Button asChild size="icon" variant="ghost" aria-label="Kaydedilenler" title="Kaydedilenler" className="hidden rounded-full text-white hover:bg-white/10 hover:text-white sm:inline-flex">
              <Link href="/favoriler">
                <Bookmark className="h-5 w-5" />
              </Link>
            </Button>
            {session?.user ? (
              <Link
                href={profileHref}
                className="ml-1 flex h-10 items-center gap-2 rounded-full border border-white/16 bg-white/10 py-1 pl-2 pr-3 text-white backdrop-blur transition hover:bg-white hover:text-[#111111]"
                aria-label="Profil"
              >
                <span
                  className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full bg-white text-[#111111]"
                  style={session.user.image ? { backgroundImage: `url(${session.user.image})`, backgroundPosition: "center", backgroundSize: "cover" } : undefined}
                >
                  {session.user.image ? <span className="sr-only">Profil</span> : <UserCircle className="h-5 w-5" />}
                </span>
                <span className="hidden max-w-[110px] truncate text-xs font-black md:block">{session.user.name || session.user.email || "Profil"}</span>
              </Link>
            ) : (
              <div className="flex items-center gap-2">
                <Button asChild size="sm" variant="ghost" className="rounded-full text-white hover:bg-white/10 hover:text-white">
                  <Link href="/giris">Giri&#351;</Link>
                </Button>
                <Button asChild size="sm" className="hidden rounded-full sm:inline-flex">
                  <Link href="/kayit">Kay&#305;t Ol</Link>
                </Button>
              </div>
            )}
          </div>
        </div>
      </header>

      <MobileBottomNav />
    </>
  );
}
