
import type {
  FastifyReply,
  FastifyRequest
} from "fastify";

import { db } from "../db/client.js";
import { verifyAccessToken } from "./verify.js";

import type {
  AuthenticatedUser,
  UserRole
} from "./types.js";

declare module "fastify" {
  interface FastifyRequest {
    authUser: AuthenticatedUser | null;
  }
}

export async function requireAuth(
  request: FastifyRequest,
  reply: FastifyReply
): Promise<void> {
  request.authUser = null;

  const authorization = request.headers.authorization;

  if (!authorization?.startsWith("Bearer ")) {
    await reply.code(401).send({
      error: "Требуется авторизация"
    });
    return;
  }

  const token = authorization.slice(7).trim();

  if (!token) {
    await reply.code(401).send({
      error: "Токен отсутствует"
    });
    return;
  }

  let payload;

  try {
    payload = verifyAccessToken(token);
  } catch {
    await reply.code(401).send({
      error: "Недействительный или просроченный токен"
    });
    return;
  }

  try {
    const result = await db.query<{
      id: string;
      telegram_id: string | null;
      email: string | null;
      status: string;
      token_version: number;
      role: UserRole;
    }>(
      `SELECT
         u.id,
         u.telegram_id,
         u.email,
         u.status,
         u.token_version,
         ur.role
       FROM users u
       JOIN user_roles ur ON ur.user_id = u.id
       WHERE u.id = $1
         AND ur.role = $2
       LIMIT 1`,
      [payload.sub, payload.role]
    );

    const user = result.rows[0];

    if (
      !user ||
      user.status !== "active" ||
      user.token_version !== payload.tokenVersion
    ) {
      await reply.code(401).send({
        error: "Сессия недействительна. Войдите снова."
      });
      return;
    }

    request.authUser = {
      id: user.id,
      telegramId: user.telegram_id,
      email: user.email,
      role: user.role,
      isActive: true
    };
  } catch (error) {
    request.log.error(error, "Ошибка проверки авторизации");

    await reply.code(503).send({
      error: "Сервис авторизации временно недоступен"
    });
  }
}
