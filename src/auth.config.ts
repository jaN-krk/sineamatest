import type { NextAuthConfig } from "next-auth";

const secureCookies = process.env.AUTH_URL?.startsWith("https://") || process.env.NEXTAUTH_URL?.startsWith("https://");

export const authConfig = {
  secret: process.env.AUTH_SECRET || "development-only-cinescope-tr-secret",
  session: { strategy: "jwt" },
  cookies: {
    sessionToken: {
      name: `${secureCookies ? "__Secure-" : ""}cinescope.session-token`,
      options: {
        httpOnly: true,
        sameSite: "lax",
        path: "/",
        secure: secureCookies
      }
    }
  },
  pages: {
    signIn: "/giris"
  },
  providers: [],
  callbacks: {
    jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.role = user.role;
        token.picture = user.image;
      }
      return token;
    },
    session({ session, token }) {
      if (session.user) {
        session.user.id = String(token.id);
        session.user.role = token.role ?? "user";
        session.user.image = token.picture ?? null;
      }
      return session;
    }
  }
} satisfies NextAuthConfig;
