import bcrypt from "bcryptjs";
import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { authConfig } from "@/auth.config";
import { findLocalUser } from "@/lib/local-users";
import { prisma } from "@/lib/prisma";
import { loginSchema } from "@/lib/security";

export const { handlers, auth, signIn, signOut } = NextAuth({
  ...authConfig,
  providers: [
    Credentials({
      name: "Email",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Şifre", type: "password" }
      },
      async authorize(credentials) {
        const parsed = loginSchema.safeParse(credentials);
        if (!parsed.success) return null;

        let user = null;
        if (process.env.DATABASE_URL) {
          try {
            user = await prisma.user.findUnique({
              where: { email: parsed.data.email }
            });
          } catch {
            user = await findLocalUser(parsed.data.email);
          }
        }

        if (!user) {
          user = await findLocalUser(parsed.data.email);
        }

        if (!user?.passwordHash) return null;

        const valid = await bcrypt.compare(parsed.data.password, user.passwordHash);
        if (!valid) return null;

        return {
          id: user.id,
          email: user.email,
          name: user.name,
          image: "image" in user ? user.image : null,
          role: user.role
        };
      }
    })
  ]
});
