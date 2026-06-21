import bcrypt from "bcryptjs";
import { promises as fs } from "fs";
import path from "path";
import type { Role } from "@prisma/client";

type LocalUser = {
  id: string;
  name: string;
  email: string;
  image?: string | null;
  passwordHash: string;
  role: Role;
};

const usersPath = path.join(process.cwd(), ".local-users.json");

async function readUsers(): Promise<LocalUser[]> {
  try {
    const raw = await fs.readFile(usersPath, "utf8");
    return JSON.parse(raw) as LocalUser[];
  } catch {
    const adminHash = await bcrypt.hash("Admin12345!", 12);
    const userHash = await bcrypt.hash("User12345!", 12);
    const seed: LocalUser[] = [
      {
        id: "local-admin",
        name: "Demo Admin",
        email: "admin@cinescope.local",
        passwordHash: adminHash,
        role: "admin"
      },
      {
        id: "local-user",
        name: "Demo Kullanıcı",
        email: "user@cinescope.local",
        passwordHash: userHash,
        role: "user"
      }
    ];
    await fs.writeFile(usersPath, JSON.stringify(seed, null, 2), "utf8");
    return seed;
  }
}

async function writeUsers(users: LocalUser[]) {
  await fs.writeFile(usersPath, JSON.stringify(users, null, 2), "utf8");
}

export async function findLocalUser(email: string) {
  const users = await readUsers();
  return users.find((user) => user.email.toLowerCase() === email.toLowerCase()) ?? null;
}

export async function listLocalUsers() {
  return readUsers();
}

export async function updateLocalUserImage(userId: string, image: string | null) {
  const users = await readUsers();
  const index = users.findIndex((user) => user.id === userId);
  if (index === -1) throw new Error("USER_NOT_FOUND");

  users[index] = { ...users[index], image };
  await writeUsers(users);
  return users[index];
}

export async function createLocalUser(input: { name: string; email: string; password: string }) {
  const users = await readUsers();
  if (users.some((user) => user.email.toLowerCase() === input.email.toLowerCase())) {
    throw new Error("EMAIL_EXISTS");
  }

  const passwordHash = await bcrypt.hash(input.password, 12);
  const user: LocalUser = {
    id: `local-${Date.now()}`,
    name: input.name,
    email: input.email,
    passwordHash,
    role: "user"
  };
  users.push(user);
  await writeUsers(users);
  return user;
}
