import { Mail, ShieldCheck, UserRound } from "lucide-react";
import { AdminShell } from "@/components/admin-shell";
import { AdminUserImageForm } from "@/components/admin-user-image-form";
import { listLocalUsers } from "@/lib/local-users";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

type AdminUserRow = {
  id: string;
  name: string | null;
  email: string;
  role: string;
  image?: string | null;
  createdAt?: Date | null;
};

async function getUsers(): Promise<AdminUserRow[]> {
  if (process.env.DATABASE_URL) {
    try {
      return await prisma.user.findMany({
        select: { id: true, name: true, email: true, role: true, image: true, createdAt: true },
        orderBy: { createdAt: "desc" },
        take: 30
      });
    } catch {
      // Fall back to local development users.
    }
  }

  const users = await listLocalUsers();
  return users.map((user) => ({
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    image: user.image ?? null,
    createdAt: null
  }));
}

export default async function AdminUsersPage() {
  const users = await getUsers();

  return (
    <AdminShell title="Kullanıcı Yönetimi">
      <div className="grid gap-5 xl:grid-cols-[0.9fr_1.1fr]">
        <section className="rounded-[24px] border border-black/6 bg-white p-5 shadow-[0_16px_48px_rgba(17,17,17,0.07)] dark:border-white/10 dark:bg-[#0B0B0B]">
          <p className="text-[11px] font-black uppercase tracking-wide text-primary">Kullanıcılar</p>
          <h2 className="mt-2 text-[26px] font-black tracking-[-0.04em] text-[#111111] dark:text-white">
            {users.length.toLocaleString("tr-TR")} kayıtlı hesap
          </h2>
          <p className="mt-3 text-sm leading-6 text-[#555555] dark:text-white/58">
            Kullanıcı avatarları burada URL ile yönetilir. DB bağlı değilse local kullanıcı dosyasına kaydedilir.
          </p>

          <div className="mt-6 grid gap-3">
            {[
              ["Admin", users.filter((user) => user.role === "admin").length],
              ["Editör", users.filter((user) => user.role === "editor").length],
              ["Üye", users.filter((user) => user.role === "user").length]
            ].map(([label, value]) => (
              <div key={label} className="flex items-center justify-between rounded-[16px] bg-[#F7F7F7] p-4 dark:bg-white/5">
                <span className="text-sm font-black text-[#111111] dark:text-white">{label}</span>
                <span className="text-sm font-black text-primary">{value}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-4">
          {users.map((user) => (
            <article key={user.id} className="grid gap-4 rounded-[24px] border border-black/6 bg-white p-4 shadow-[0_16px_48px_rgba(17,17,17,0.07)] dark:border-white/10 dark:bg-[#0B0B0B] md:grid-cols-[88px_1fr]">
              <span
                className="flex h-[88px] w-[88px] items-center justify-center rounded-[22px] bg-[#111111] text-[28px] font-black text-white"
                style={user.image ? { backgroundImage: `url(${user.image})`, backgroundPosition: "center", backgroundSize: "cover" } : undefined}
              >
                {user.image ? "" : (user.name || user.email).slice(0, 1).toUpperCase()}
              </span>
              <div className="min-w-0">
                <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                  <div className="min-w-0">
                    <h3 className="truncate text-[20px] font-black tracking-[-0.03em] text-[#111111] dark:text-white">
                      {user.name || "İsimsiz kullanıcı"}
                    </h3>
                    <p className="mt-2 flex items-center gap-2 text-sm font-semibold text-[#555555] dark:text-white/58">
                      <Mail className="h-4 w-4" />
                      {user.email}
                    </p>
                  </div>
                  <span className="inline-flex w-fit items-center gap-2 rounded-full bg-primary/10 px-3 py-1.5 text-xs font-black text-primary">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    {user.role}
                  </span>
                </div>

                <div className="mt-4 grid gap-3 md:grid-cols-[1fr_220px] md:items-end">
                  <AdminUserImageForm userId={user.id} initialImage={user.image} />
                  <div className="rounded-[16px] bg-[#F7F7F7] p-3 text-xs font-bold text-[#666666] dark:bg-white/5 dark:text-white/54">
                    <UserRound className="mb-2 h-4 w-4 text-primary" />
                    {user.createdAt ? `Katılım: ${user.createdAt.toLocaleDateString("tr-TR")}` : "Local kullanıcı"}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </section>
      </div>
    </AdminShell>
  );
}
