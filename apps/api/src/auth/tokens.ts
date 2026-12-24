import { createHmac } from "node:crypto";

import type {
  AuthenticatedUser,
  AuthTokens
} from "./types.js";

import { env } from "../config/env.js";

const ACCESS_TOKEN_TTL_SECONDS = 15 * 60;
const REFRESH_TOKEN_TTL_SECONDS = 30 * 24 * 60 * 60;

const JWT_HEADER = {
  alg: "HS256",
  typ: "JWT"
};

function getAccessSecret(): string {
  if (!env.JWT_ACCESS_SECRET || env.JWT_ACCESS_SECRET.length < 32) {
    throw new Error("JWT access secret must contain at least 32 characters");
  }

  return env.JWT_ACCESS_SECRET;
}

function getRefreshSecret(): string {
  if (!env.JWT_REFRESH_SECRET || env.JWT_REFRESH_SECRET.length < 32) {
    throw new Error("JWT refresh secret must contain at least 32 characters");
  }

  return env.JWT_REFRESH_SECRET;
}

function signToken(
  payload: Record<string, unknown>,
  secret: string
): string {
  const header = Buffer.from(JSON.stringify(JWT_HEADER)).toString("base64url");
  const body = Buffer.from(JSON.stringify(payload)).toString("base64url");
  const unsignedToken = `${header}.${body}`;

  const signature = createHmac("sha256", secret)
    .update(unsignedToken)
    .digest("base64url");

  return `${unsignedToken}.${signature}`;
}

export function createAuthTokens(
  user: AuthenticatedUser,
  tokenVersion: number
): AuthTokens {
  if (!Number.isSafeInteger(tokenVersion) || tokenVersion < 0) {
    throw new Error("Invalid token version");
  }

  const now = Math.floor(Date.now() / 1000);

  const payload = {
    sub: user.id,
    role: user.role,
    telegramId: user.telegramId ?? undefined,
    tokenVersion,
    iat: now
  };

  const accessToken = signToken(
    { ...payload, exp: now + ACCESS_TOKEN_TTL_SECONDS },
    getAccessSecret()
  );

  const refreshToken = signToken(
    {
      ...payload,
      type: "refresh",
      exp: now + REFRESH_TOKEN_TTL_SECONDS
    },
    getRefreshSecret()
  );

  return {
    accessToken,
    refreshToken,
    tokenType: "Bearer"
  };
}

