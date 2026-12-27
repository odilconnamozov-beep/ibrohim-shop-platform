
import type { FastifyInstance } from "fastify";
import { z } from "zod";

import { db } from "../db/client.js";
import { verifyTelegramWebAppData } from "../auth/telegram.js";
import { createAuthTokens } from "../auth/tokens.js";
import { requireAuth } from "../auth/guard.js";

import type {
  AuthenticatedUser,
  UserRole
} from "../auth/types.js";

const loginSchema = z.object({
  initData: z.string().min(1).max(10000)
});

const rolePriority: UserRole[] = [
  "owner",
  "admin",
  "finance",
  "delivery",
  "seller",
  "customer"
];

export async function authRoutes(app: FastifyInstance) {
  app.post("/auth/telegram", async (request, reply) => {
    const parsed = loginSchema.safeParse(request.body);

    if (!parsed.success) {
      return reply.code(400).send({
        error: "Некорректные данные авторизации"
      });
    }

    let telegramData;

    try {
      telegramData = verifyTelegramWebAppData(
        parsed.data.initData
      );
    } catch {
      return reply.code(401).send({
        error: "Не удалось подтвердить авторизацию Telegram"
      });
    }

    const telegramUser = telegramData.user;

    const fullName = [
      telegramUser.first_name,
      telegramUser.last_name
    ]
      .filter(Boolean)
      .join(" ")
      .trim()
      .slice(0, 150);

    const client = await db.connect();

    try {
      await client.query("BEGIN");

      const userResult = await client.query(
        `INSERT INTO users (
           telegram_id,
           full_name
         )
         VALUES ($1, $2)
         ON CONFLICT (telegram_id)
         DO UPDATE SET
           full_name = EXCLUDED.full_name,
           updated_at = NOW()
         RETURNING
           id,
           telegram_id,
           full_name,
           email,
           status,
           token_version`,
        [
          String(telegramUser.id),
          fullName || "Telegram User"
        ]
      );

      const user = userResult.rows[0];

      if (!user || user.status !== "active") {
        await client.query("ROLLBACK");

        return reply.code(403).send({
          error: "Доступ к магазину ограничен"
        });
      }

      await client.query(
        `INSERT INTO user_roles (user_id, role)
         VALUES ($1, 'customer')
         ON CONFLICT (user_id, role) DO NOTHING`,
        [user.id]
      );

      const rolesResult = await client.query<{
        role: UserRole;
      }>(
        `SELECT role
         FROM user_roles
         WHERE user_id = $1`,
        [user.id]
      );

      const roles = rolesResult.rows.map(
        (row) => row.role
      );

      const role =
        rolePriority.find((candidate) =>
          roles.includes(candidate)
        ) ?? "customer";

      await client.query("COMMIT");

      const authenticatedUser: AuthenticatedUser = {
        id: user.id,
        telegramId: String(user.telegram_id),
        email: user.email,
        role,
        isActive: true
      };

      const tokens = createAuthTokens(
        authenticatedUser,
        user.token_version
      );

      return {
        success: true,
        user: {
          id: user.id,
          telegramId: String(user.telegram_id),
          fullName: user.full_name,
          role
        },
        tokens
      };
    } catch (error) {
      await client.query("ROLLBACK");

      request.log.error(error);

      return reply.code(500).send({
        error: "Не удалось выполнить вход"
      });
    } finally {
      client.release();
    }
  });

  app.get(
    "/auth/me",
    {
      preHandler: requireAuth
    },
    async (request, reply) => {
      const user = request.authUser;

      if (!user) {
        return reply.code(401).send({
          error: "Требуется авторизация"
        });
      }

      return {
        success: true,
        user
      };
    }
  );
}
