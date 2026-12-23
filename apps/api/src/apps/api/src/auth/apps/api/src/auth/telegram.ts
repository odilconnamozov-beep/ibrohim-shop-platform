
import {
  createHmac,
  timingSafeEqual
} from "node:crypto";

import { env } from "../config/env.js";

export interface TelegramWebAppUser {
  id: number;
  first_name: string;
  last_name?: string;
  username?: string;
  language_code?: string;
}

export interface VerifiedTelegramData {
  user: TelegramWebAppUser;
  authDate: number;
}

const MAX_AUTH_AGE_SECONDS = 300;

export function verifyTelegramWebAppData(
  initData: string
): VerifiedTelegramData {
  const botToken = env.TELEGRAM_BOT_TOKEN;

  if (!botToken) {
    throw new Error("Telegram bot token is not configured");
  }

  if (!initData || initData.length > 10000) {
    throw new Error("Invalid Telegram authentication data");
  }

  const params = new URLSearchParams(initData);
  const receivedHash = params.get("hash");

  if (!receivedHash || !/^[a-f0-9]{64}$/i.test(receivedHash)) {
    throw new Error("Invalid Telegram authentication hash");
  }

  const dataCheckString = Array.from(params.entries())
    .filter(([key]) => key !== "hash")
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([key, value]) => `${key}=${value}`)
    .join("\n");

  const secretKey = createHmac("sha256", "WebAppData")
    .update(botToken)
    .digest();

  const calculatedHash = createHmac("sha256", secretKey)
    .update(dataCheckString)
    .digest();

  const receivedHashBuffer = Buffer.from(receivedHash, "hex");

  if (
    receivedHashBuffer.length !== calculatedHash.length ||
    !timingSafeEqual(receivedHashBuffer, calculatedHash)
  ) {
    throw new Error("Telegram authentication verification failed");
  }

  const authDateValue = params.get("auth_date");
  const authDate = Number(authDateValue);
  const now = Math.floor(Date.now() / 1000);

  if (
    !authDateValue ||
    !Number.isSafeInteger(authDate) ||
    authDate > now ||
    now - authDate > MAX_AUTH_AGE_SECONDS
  ) {
    throw new Error("Telegram authentication data has expired");
  }

  const userValue = params.get("user");

  if (!userValue) {
    throw new Error("Telegram user information is missing");
  }

  let user: TelegramWebAppUser;

  try {
    user = JSON.parse(userValue) as TelegramWebAppUser;
  } catch {
    throw new Error("Invalid Telegram user information");
  }

  if (
    !Number.isSafeInteger(user.id) ||
    user.id <= 0 ||
    typeof user.first_name !== "string"
  ) {
    throw new Error("Invalid Telegram user information");
  }

  return {
    user,
    authDate
  };
}
