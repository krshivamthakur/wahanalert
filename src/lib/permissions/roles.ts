import type { UserRole } from "@/types/database";

export function isModeratorOrAdmin(role?: UserRole | null): boolean {
  return role === "moderator" || role === "admin";
}

export function isAdmin(role?: UserRole | null): boolean {
  return role === "admin";
}

export function isAuthority(role?: UserRole | null): boolean {
  return role === "authority";
}

export function canModerateAlerts(role?: UserRole | null): boolean {
  return role === "moderator" || role === "admin";
}

export function canManageUsersAndCategories(role?: UserRole | null): boolean {
  return role === "admin";
}
