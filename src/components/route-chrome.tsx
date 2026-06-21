"use client";

import { useEffect, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { CookieConsent } from "@/components/cookie-consent";
import { cn } from "@/lib/utils";

export function RouteChrome({
  children,
  navbar,
  footer,
  feedback
}: {
  children: ReactNode;
  navbar: ReactNode;
  footer: ReactNode;
  feedback: ReactNode;
}) {
  const pathname = usePathname();
  const admin = pathname.startsWith("/admin");

  useEffect(() => {
    document.body.classList.toggle("admin-route", admin);
    return () => {
      document.body.classList.remove("admin-route");
    };
  }, [admin]);

  return (
    <>
      {admin ? null : navbar}
      <main className={cn(admin ? "pb-0 pt-0" : "pt-[72px] pb-24 lg:pb-0")}>{children}</main>
      {admin ? null : <CookieConsent />}
      {admin ? null : feedback}
      {admin ? null : footer}
    </>
  );
}
