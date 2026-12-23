import jwt from "@fastify/jwt";

import type {
  AuthenticatedUser,
  AuthTokens
} from "./types.js";

import { env } from "../config/env.js";

const ACCESS_TOKEN_TTL = "15m";
const REFRESH_TOKEN_TTL = "30d";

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

export function createAuthTokens(
  user: AuthenticatedUser,
  tokenVersion: number
): AuthTokens {
  const payload = {
    sub: user.id,
    role: user.role,
    telegramId: user.telegramId ?? undefined,
    tokenVersion
  };

  const accessToken = jwt.sign(payload, getAccessSecret(), {
    expiresIn: ACCESS_TOKEN_TTL
  });

  const refreshToken = jwt.sign(
    { ...payload, type: "refresh" },
    getRefreshSecret(),
    { expiresIn: REFRESH_TOKEN_TTL }
  );

  return {
    accessToken,
    refreshToken,
    tokenType: "Bearer"
  };
}

