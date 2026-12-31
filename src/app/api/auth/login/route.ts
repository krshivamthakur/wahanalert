import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma, isDatabaseConfigured } from "@/lib/prisma";
import { verifyPassword, signSessionToken, SESSION_COOKIE } from "@/lib/auth/session";

const loginBodySchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(6),
});

const LOCAL_ACCOUNTS = [
  {
    id: "admin-1",
    email: "admin@wahanalert.in",
    password: process.env.ADMIN_PASSWORD || "Admin@123456",
    name: "Platform Admin",
    role: "ADMIN" as const,
  },
  {
    id: "owner-1",
    email: "owner@wahanalert.in",
    password: "DemoOwner@123",
    name: "Demo Owner",
    role: "OWNER" as const,
  },
  {
    id: "customer-1",
    email: "customer@wahanalert.in",
    password: "Customer@123",
    name: "Demo Customer",
    role: "CUSTOMER" as const,
  },
];

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = loginBodySchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid email or password" }, { status: 400 });
  }

  let matchedUser: {
    id: string;
    email: string;
    name: string;
    role: "OWNER" | "ADMIN" | "CUSTOMER";
  } | null = null;

  if (isDatabaseConfigured()) {
    try {
      const user = await prisma.user.findUnique({ where: { email: parsed.data.email } });
      if (user && user.isActive && verifyPassword(parsed.data.password, user.passwordHash)) {
        matchedUser = {
          id: user.id,
          email: user.email,
          name: user.name,
          role: user.role,
        };
      }
    } catch {
      // Fall back to local seeded accounts if PostgreSQL is not running locally
    }
  }

  if (!matchedUser) {
    const local = LOCAL_ACCOUNTS.find(
      (a) =>
        a.email.toLowerCase() === parsed.data.email.toLowerCase() &&
        a.password === parsed.data.password
    );
    if (local) {
      matchedUser = {
        id: local.id,
        email: local.email,
        name: local.name,
        role: local.role,
      };
    }
  }

  if (!matchedUser) {
    return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
  }

  const token = signSessionToken({
    userId: matchedUser.id,
    email: matchedUser.email,
    name: matchedUser.name,
    role: matchedUser.role,
  });

  const res = NextResponse.json({ user: matchedUser });
  res.cookies.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
  return res;
}
