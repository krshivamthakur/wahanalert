import { prisma, isDatabaseConfigured } from "@/lib/prisma";
import { getCurrentSession } from "@/lib/auth/session";
import { DEMO_QR_CODES, DEMO_VISITOR_ALERTS } from "@/features/qr/demo-data";
import { listQRCodes, updateManagedQRCode } from "@/features/qr/store";

export interface AdminUserItem {
  id: string;
  email: string;
  name: string;
  role: "OWNER" | "ADMIN";
  isActive: boolean;
  createdAt: string;
}

export interface AdminSubscriptionItem {
  id: string;
  userEmail: string;
  userName: string;
  planName: string;
  status: string;
  renewsAt: string | null;
}

// In-memory fallback store for local development when PostgreSQL is not running
const globalAdminStore = globalThis as unknown as {
  __wahanalertAdminStore?: {
    users: AdminUserItem[];
    qrCodes: typeof DEMO_QR_CODES;
    alerts: typeof DEMO_VISITOR_ALERTS;
    subscriptions: AdminSubscriptionItem[];
  };
};

function getFallbackStore() {
  if (!globalAdminStore.__wahanalertAdminStore) {
    globalAdminStore.__wahanalertAdminStore = {
      users: [
        {
          id: "admin-1",
          email: "admin@wahanalert.in",
          name: "Platform Admin",
          role: "ADMIN",
          isActive: true,
          createdAt: "2026-12-28T10:00:00.000Z",
        },
        {
          id: "owner-1",
          email: "owner@wahanalert.in",
          name: "Demo Owner",
          role: "OWNER",
          isActive: true,
          createdAt: "2026-12-28T10:05:00.000Z",
        },
      ],
      qrCodes: DEMO_QR_CODES.map((q) => ({ ...q })),
      alerts: DEMO_VISITOR_ALERTS.map((a) => ({ ...a })),
      subscriptions: [
        {
          id: "sub-1",
          userEmail: "owner@wahanalert.in",
          userName: "Demo Owner",
          planName: "Fleet & Business",
          status: "ACTIVE",
          renewsAt: "2027-12-28T00:00:00.000Z",
        },
      ],
    };
  }
  return globalAdminStore.__wahanalertAdminStore;
}

export async function requireAdminSession() {
  const session = await getCurrentSession();
  if (!session || session.role !== "ADMIN") {
    return null;
  }
  return session;
}

export async function getAdminOverview() {
  const fallback = getFallbackStore();
  if (!isDatabaseConfigured()) {
    return {
      usersCount: fallback.users.length,
      qrCodesCount: fallback.qrCodes.length,
      alertsCount: fallback.alerts.length,
      subscriptionsCount: fallback.subscriptions.length,
      mode: "local-preview" as const,
    };
  }

  try {
    const [usersCount, qrCodesCount, alertsCount, subscriptionsCount] = await Promise.all([
      prisma.user.count(),
      prisma.qRCode.count(),
      prisma.alert.count(),
      prisma.subscription.count(),
    ]);
    return {
      usersCount,
      qrCodesCount,
      alertsCount,
      subscriptionsCount,
      mode: "postgres" as const,
    };
  } catch {
    return {
      usersCount: fallback.users.length,
      qrCodesCount: fallback.qrCodes.length,
      alertsCount: fallback.alerts.length,
      subscriptionsCount: fallback.subscriptions.length,
      mode: "local-preview" as const,
    };
  }
}

export async function listAdminUsers(): Promise<AdminUserItem[]> {
  const fallback = getFallbackStore();
  if (!isDatabaseConfigured()) return fallback.users;

  try {
    const rows = await prisma.user.findMany({
      orderBy: { createdAt: "desc" },
      select: { id: true, email: true, name: true, role: true, isActive: true, createdAt: true },
    });
    return rows.map((r) => ({ ...r, createdAt: r.createdAt.toISOString() }));
  } catch {
    return fallback.users;
  }
}

export async function updateAdminUser(
  id: string,
  patch: { isActive?: boolean; role?: "OWNER" | "ADMIN" }
) {
  const fallback = getFallbackStore();
  if (!isDatabaseConfigured()) {
    fallback.users = fallback.users.map((u) => (u.id === id ? { ...u, ...patch } : u));
    return fallback.users.find((u) => u.id === id) ?? null;
  }

  try {
    const updated = await prisma.user.update({
      where: { id },
      data: patch,
      select: { id: true, email: true, name: true, role: true, isActive: true, createdAt: true },
    });
    return { ...updated, createdAt: updated.createdAt.toISOString() };
  } catch {
    fallback.users = fallback.users.map((u) => (u.id === id ? { ...u, ...patch } : u));
    return fallback.users.find((u) => u.id === id) ?? null;
  }
}

export async function listAdminQRCodes() {
  return listQRCodes();
}

export async function updateAdminQRStatus(
  id: string,
  status: "ACTIVE" | "INACTIVE" | "REVOKED"
) {
  return updateManagedQRCode(id, { status });
}

export async function listAdminAlerts() {
  const fallback = getFallbackStore();
  if (!isDatabaseConfigured()) return fallback.alerts;

  try {
    const rows = await prisma.alert.findMany({
      orderBy: { createdAt: "desc" },
      include: { qrCode: { select: { token: true, displayName: true, category: true } } },
    });
    return rows.map((r) => ({
      id: r.id,
      qrToken: r.qrCode.token,
      qrDisplayName: r.qrCode.displayName,
      category: r.qrCode.category,
      alertType: r.alertType,
      visitorName: r.visitorName,
      message: r.message ?? "",
      status: r.status,
      createdAt: r.createdAt.toISOString(),
    }));
  } catch {
    return fallback.alerts;
  }
}

export async function updateAdminAlertStatus(
  id: string,
  status: "NEW" | "ACKNOWLEDGED" | "RESOLVED" | "DISMISSED"
) {
  const fallback = getFallbackStore();
  if (!isDatabaseConfigured()) {
    fallback.alerts = fallback.alerts.map((a) => (a.id === id ? { ...a, status } : a));
    return fallback.alerts.find((a) => a.id === id) ?? null;
  }

  try {
    return await prisma.alert.update({
      where: { id },
      data: { status },
      select: { id: true, status: true },
    });
  } catch {
    fallback.alerts = fallback.alerts.map((a) => (a.id === id ? { ...a, status } : a));
    return fallback.alerts.find((a) => a.id === id) ?? null;
  }
}

export async function listAdminSubscriptions(): Promise<AdminSubscriptionItem[]> {
  const fallback = getFallbackStore();
  if (!isDatabaseConfigured()) return fallback.subscriptions;

  try {
    const rows = await prisma.subscription.findMany({
      orderBy: { createdAt: "desc" },
      include: { user: { select: { email: true, name: true } } },
    });
    return rows.map((r) => ({
      id: r.id,
      userEmail: r.user.email,
      userName: r.user.name,
      planName: r.planName,
      status: r.status,
      renewsAt: r.renewsAt ? r.renewsAt.toISOString() : null,
    }));
  } catch {
    return fallback.subscriptions;
  }
}

export async function updateAdminSubscription(id: string, status: string) {
  const fallback = getFallbackStore();
  if (!isDatabaseConfigured()) {
    fallback.subscriptions = fallback.subscriptions.map((s) =>
      s.id === id ? { ...s, status } : s
    );
    return fallback.subscriptions.find((s) => s.id === id) ?? null;
  }

  try {
    return await prisma.subscription.update({
      where: { id },
      data: { status },
    });
  } catch {
    fallback.subscriptions = fallback.subscriptions.map((s) =>
      s.id === id ? { ...s, status } : s
    );
    return fallback.subscriptions.find((s) => s.id === id) ?? null;
  }
}
