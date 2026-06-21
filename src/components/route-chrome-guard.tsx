"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function RouteChromeGuard() {
  const pathname = usePathname();

  useEffect(() => {
    const admin = pathname.startsWith("/admin");
    document.body.classList.toggle("admin-route", admin);
    return () => {
      document.body.classList.remove("admin-route");
    };
  }, [pathname]);

  return null;
}
