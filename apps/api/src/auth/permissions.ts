
import type { UserRole } from "./types.js";

export const PERMISSIONS = {
  "products:read:own": ["seller"],
  "products:write:own": ["seller"],
  "orders:read:own": ["seller"],
  "orders:manage:own": ["seller"],
  "finance:read:own": ["seller"],

  "users:manage": ["admin", "owner"],
  "sellers:manage": ["admin", "owner"],
  "products:manage:all": ["admin", "owner"],
  "orders:manage:all": ["admin", "owner"],
  "delivery:manage": ["admin", "owner"],
  "support:manage": ["admin", "owner"],
  "advertising:manage": ["admin", "owner"],

  "finance:read:all": ["finance", "admin", "owner"],
  "finance:manage": ["finance", "admin", "owner"],

  "delivery:read:assigned": ["delivery"],
  "delivery:update:assigned": ["delivery"]
} as const satisfies Record<string, readonly UserRole[]>;

export type Permission = keyof typeof PERMISSIONS;

export function hasPermission(
  role: UserRole,
  permission: Permission
): boolean {
  return PERMISSIONS[permission].includes(role as never);
}

export function isPrivilegedRole(role: UserRole): boolean {
  return role === "admin" || role === "owner";
}
