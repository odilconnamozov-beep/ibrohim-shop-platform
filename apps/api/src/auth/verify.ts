
import {
  createHmac,
  timingSafeEqual
} from "node:crypto";

import { env } from "../config/env.js";
import { USER_ROLES } from "./types.js";
import type { JwtPayload } from "./types.js";

interface VerifiedAccessToken extends JwtPayload {
  iat: number;
  exp: number;
}

function getAccessSecret(): string {
  const secret = env.JWT_ACCESS_SECRET;

  if (!secret || secret.length < 32) {
    throw new Error("JWT access secret is not configured correctly");
  }

  return secret;
}

export function verifyAccessToken(
  token: string
): VerifiedAccessToken {
  const parts = token.split(".");

  if (parts.length !== 3) {
    throw new Error("Invalid access token");
  }

  const [encodedHeader, encodedPayload, signature] = parts;

  if (!encodedHeader || !encodedPayload || !signature) {
    throw new Error("Invalid access token");
  }

  const header = JSON.parse(
    Buffer.from(encodedHeader, "base64url").toString("utf8")
  );

  if (header.alg !== "HS256" || header.typ !== "JWT") {
    throw new Error("Unsupported token format");
  }

  const unsignedToken = `${encodedHeader}.${encodedPayload}`;

  const expectedSignature = createHmac(
    "sha256",
    getAccessSecret()
  )
    .update(unsignedToken)
    .digest();

  const receivedSignature = Buffer.from(signature, "base64url");

  if (
    receivedSignature.length !== expectedSignature.length ||
    !timingSafeEqual(receivedSignature, expectedSignature)
  ) {
    throw new Error("Invalid token signature");
  }

  const payload = JSON.parse(
    Buffer.from(encodedPayload, "base64url").toString("utf8")
  );

  const now = Math.floor(Date.now() / 1000);

  if (
    typeof payload.sub !== "string" ||
    typeof payload.role !== "string" ||
    !USER_ROLES.includes(payload.role as (typeof USER_ROLES)[number]) ||
    typeof payload.tokenVersion !== "number" ||
    !Number.isSafeInteger(payload.tokenVersion) ||
    typeof payload.iat !== "number" ||
    typeof payload.exp !== "number" ||
    payload.exp <= now ||
    payload.iat > now + 30 ||
    payload.exp <= payload.iat ||
    payload.type === "refresh"
  ) {
    throw new Error("Invalid or expired access token");
  }

  return {
    sub: payload.sub,
    role: payload.role as JwtPayload["role"],
    telegramId:
      typeof payload.telegramId === "string"
        ? payload.telegramId
        : undefined,
    tokenVersion: payload.tokenVersion,
    iat: payload.iat,
    exp: payload.exp
  };
}
