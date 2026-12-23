
export const USER_ROLES = [
  "customer",
  "seller",
  "admin",
  "owner",
  "finance",
  "delivery"
] as const;

export type UserRole = (typeof USER_ROLES)[number];

export interface AuthenticatedUser {
  id: string;
  telegramId: string | null;
  email: string | null;
  role: UserRole;
  isActive: boolean;
}

export interface JwtPayload {
  sub: string;
  role: UserRole;
  telegramId?: string;
  tokenVersion: number;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  tokenType: "Bearer";
}
