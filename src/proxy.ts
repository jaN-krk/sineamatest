import { NextResponse } from "next/server";
import NextAuth from "next-auth";
import { authConfig } from "@/auth.config";

const { auth } = NextAuth(authConfig);

export default auth((req) => {
  const path = req.nextUrl.pathname;
  const role = req.auth?.user?.role;

  if (path.startsWith("/admin") && path !== "/admin/giris") {
    if (!role || !["admin", "editor"].includes(role)) {
      const url = new URL("/admin/giris", req.nextUrl.origin);
      url.searchParams.set("callbackUrl", path);
      return NextResponse.redirect(url);
    }
  }

  if (
    ["/profil", "/favoriler", "/izlediklerim", "/izleyeceklerim"].some((route) =>
      path.startsWith(route)
    ) &&
    !req.auth?.user
  ) {
    const url = new URL("/giris", req.nextUrl.origin);
    url.searchParams.set("callbackUrl", path);
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
});

export const config = {
  matcher: ["/admin/:path*", "/profil/:path*", "/favoriler", "/izlediklerim", "/izleyeceklerim"]
};
