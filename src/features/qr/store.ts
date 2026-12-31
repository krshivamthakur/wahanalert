import crypto from "node:crypto";
import { prisma, isDatabaseConfigured } from "@/lib/prisma";
import { DEMO_QR_CODES, type DemoQRCode } from "@/features/qr/demo-data";
import type { QRCategoryType } from "@/lib/constants/qr";

export interface ManagedQRCode extends DemoQRCode {
  allowMessages: boolean;
  allowCalls: boolean;
  createdAt: string;
}

const globalQRStore = globalThis as unknown as {
  __wahanalertQRStore?: ManagedQRCode[];
};

function getFallbackQRStore(): ManagedQRCode[] {
  if (!globalQRStore.__wahanalertQRStore) {
    globalQRStore.__wahanalertQRStore = DEMO_QR_CODES.map((q) => ({
      ...q,
      allowMessages: true,
      allowCalls: false,
      createdAt: "2026-12-28T10:00:00.000Z",
    }));
  }
  return globalQRStore.__wahanalertQRStore;
}

export function generateQRToken(category: QRCategoryType): string {
  const prefix =
    category === "VEHICLE" ? "WA-VEH" : category === "HOME" ? "WA-HOM" : "WA-SHP";
  return `${prefix}-${crypto.randomBytes(3).toString("hex").toUpperCase()}`;
}

export async function listQRCodes(userId?: string): Promise<ManagedQRCode[]> {
  const fallback = getFallbackQRStore();
  if (!isDatabaseConfigured()) return fallback;

  try {
    const rows = await prisma.qRCode.findMany({
      where: userId ? { userId } : undefined,
      orderBy: { createdAt: "desc" },
      include: { _count: { select: { scans: true, alerts: true } } },
    });
    return rows.map((r) => ({
      id: r.id,
      token: r.token,
      category: r.category,
      displayName: r.displayName,
      subtitle: r.subtitle ?? "",
      status: r.status,
      allowMessages: r.allowMessages,
      allowCalls: r.allowCalls,
      scansCount: r._count.scans,
      alertsCount: r._count.alerts,
      createdAt: r.createdAt.toISOString(),
    }));
  } catch {
    return fallback;
  }
}

export async function getQRCodeById(id: string): Promise<ManagedQRCode | null> {
  const fallback = getFallbackQRStore();
  if (!isDatabaseConfigured()) {
    return fallback.find((q) => q.id === id) ?? null;
  }

  try {
    const r = await prisma.qRCode.findUnique({
      where: { id },
      include: { _count: { select: { scans: true, alerts: true } } },
    });
    if (!r) return fallback.find((q) => q.id === id) ?? null;
    return {
      id: r.id,
      token: r.token,
      category: r.category,
      displayName: r.displayName,
      subtitle: r.subtitle ?? "",
      status: r.status,
      allowMessages: r.allowMessages,
      allowCalls: r.allowCalls,
      scansCount: r._count.scans,
      alertsCount: r._count.alerts,
      createdAt: r.createdAt.toISOString(),
    };
  } catch {
    return fallback.find((q) => q.id === id) ?? null;
  }
}

export async function getPublicQRByToken(token: string): Promise<ManagedQRCode | null> {
  const fallback = getFallbackQRStore();
  if (!isDatabaseConfigured()) {
    const found = fallback.find((q) => q.token === token);
    return found && found.status === "ACTIVE" ? found : null;
  }

  try {
    const r = await prisma.qRCode.findUnique({
      where: { token },
    });
    if (r) {
      if (r.status !== "ACTIVE") return null;
      return {
        id: r.id,
        token: r.token,
        category: r.category,
        displayName: r.displayName,
        subtitle: r.subtitle ?? "",
        status: r.status,
        allowMessages: r.allowMessages,
        allowCalls: r.allowCalls,
        scansCount: 0,
        alertsCount: 0,
        createdAt: r.createdAt.toISOString(),
      };
    }
  } catch {
    // Fall through to local store
  }

  const found = fallback.find((q) => q.token === token);
  return found && found.status === "ACTIVE" ? found : null;
}

export async function createManagedQRCode(input: {
  userId?: string;
  category: QRCategoryType;
  displayName: string;
  subtitle?: string;
  allowMessages?: boolean;
  allowCalls?: boolean;
}): Promise<ManagedQRCode> {
  const token = generateQRToken(input.category);
  const fallback = getFallbackQRStore();

  if (isDatabaseConfigured() && input.userId) {
    try {
      const created = await prisma.qRCode.create({
        data: {
          userId: input.userId,
          token,
          category: input.category,
          displayName: input.displayName,
          subtitle: input.subtitle || null,
          allowMessages: input.allowMessages ?? true,
          allowCalls: input.allowCalls ?? false,
        },
      });
      return {
        id: created.id,
        token: created.token,
        category: created.category,
        displayName: created.displayName,
        subtitle: created.subtitle ?? "",
        status: created.status,
        allowMessages: created.allowMessages,
        allowCalls: created.allowCalls,
        scansCount: 0,
        alertsCount: 0,
        createdAt: created.createdAt.toISOString(),
      };
    } catch {
      // Fall back to local store if DB not reachable
    }
  }

  const localItem: ManagedQRCode = {
    id: `qr-${crypto.randomBytes(4).toString("hex")}`,
    token,
    category: input.category,
    displayName: input.displayName,
    subtitle: input.subtitle ?? "",
    status: "ACTIVE",
    allowMessages: input.allowMessages ?? true,
    allowCalls: input.allowCalls ?? false,
    scansCount: 0,
    alertsCount: 0,
    createdAt: new Date().toISOString(),
  };
  fallback.unshift(localItem);
  return localItem;
}

export async function updateManagedQRCode(
  id: string,
  patch: Partial<{
    category: QRCategoryType;
    displayName: string;
    subtitle: string;
    status: "ACTIVE" | "INACTIVE" | "REVOKED";
    allowMessages: boolean;
    allowCalls: boolean;
  }>
): Promise<ManagedQRCode | null> {
  const fallback = getFallbackQRStore();

  if (isDatabaseConfigured()) {
    try {
      const updated = await prisma.qRCode.update({
        where: { id },
        data: patch,
      });
      return {
        id: updated.id,
        token: updated.token,
        category: updated.category,
        displayName: updated.displayName,
        subtitle: updated.subtitle ?? "",
        status: updated.status,
        allowMessages: updated.allowMessages,
        allowCalls: updated.allowCalls,
        scansCount: 0,
        alertsCount: 0,
        createdAt: updated.createdAt.toISOString(),
      };
    } catch {
      // Fall back to local store
    }
  }

  const idx = fallback.findIndex((q) => q.id === id);
  if (idx === -1) return null;
  fallback[idx] = { ...fallback[idx], ...patch };
  return fallback[idx];
}

export async function deleteManagedQRCode(id: string): Promise<boolean> {
  const fallback = getFallbackQRStore();

  if (isDatabaseConfigured()) {
    try {
      await prisma.qRCode.delete({ where: { id } });
      return true;
    } catch {
      // Fall back to local store
    }
  }

  const before = fallback.length;
  globalQRStore.__wahanalertQRStore = fallback.filter((q) => q.id !== id);
  return (globalQRStore.__wahanalertQRStore?.length ?? before) < before;
}
