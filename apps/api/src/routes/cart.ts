
import type { FastifyInstance } from "fastify";
import { z } from "zod";

import { db } from "../db/client.js";
import { requireAuth } from "../auth/guard.js";

const addItemSchema = z.object({
  productId: z.string().uuid(),
  variantId: z.string().uuid().nullable().optional(),
  quantity: z.number().int().min(1).max(10000)
});

const updateItemSchema = z.object({
  quantity: z.number().int().min(1).max(10000)
});

const uuidSchema = z.string().uuid();

export async function cartRoutes(app: FastifyInstance) {
  app.get(
    "/cart",
    { preHandler: requireAuth },
    async (request, reply) => {
      const user = request.authUser;

      if (!user) {
        return reply.code(401).send({
          error: "Требуется авторизация"
        });
      }

      const cartResult = await db.query(
        `SELECT id
         FROM carts
         WHERE user_id = $1
           AND is_demo = FALSE
           AND status = 'active'
         ORDER BY created_at DESC
         LIMIT 1`,
        [user.id]
      );

      const cart = cartResult.rows[0];

      if (!cart) {
        return {
          items: [],
          subtotalDirams: 0,
          currency: "TJS"
        };
      }

      const result = await db.query(
        `SELECT
           ci.id,
           ci.quantity,
           p.id AS product_id,
           p.name,
           p.description,
           COALESCE(pv.price_dirams, p.price_dirams) AS price_dirams,
           pv.id AS variant_id,
           pv.attributes AS variant_attributes,
           pv.stock_quantity,
           COALESCE(
             (
               SELECT pi.image_url
               FROM product_images pi
               WHERE pi.product_id = p.id
               ORDER BY pi.sort_order ASC
               LIMIT 1
             ),
             NULL
           ) AS image_url
         FROM cart_items ci
         JOIN products p ON p.id = ci.product_id
         LEFT JOIN product_variants pv
           ON pv.id = ci.variant_id
         WHERE ci.cart_id = $1
           AND p.status = 'active'
           AND p.is_demo = FALSE
         ORDER BY ci.created_at ASC`,
        [cart.id]
      );

      const items = result.rows.map((item) => ({
        id: item.id,
        productId: item.product_id,
        name: item.name,
        description: item.description,
        imageUrl: item.image_url,
        variantId: item.variant_id,
        variantAttributes: item.variant_attributes,
        quantity: item.quantity,
        unitPriceDirams: Number(item.price_dirams),
        lineTotalDirams:
          Number(item.price_dirams) * item.quantity,
        stockQuantity: item.stock_quantity
      }));

      const subtotalDirams = items.reduce(
        (sum, item) => sum + item.lineTotalDirams,
        0
      );

      return {
        items,
        subtotalDirams,
        currency: "TJS"
      };
    }
  );

  app.post(
    "/cart/items",
    { preHandler: requireAuth },
    async (request, reply) => {
      const user = request.authUser;

      if (!user) {
        return reply.code(401).send({
          error: "Требуется авторизация"
        });
      }

      const parsed = addItemSchema.safeParse(request.body);

      if (!parsed.success) {
        return reply.code(400).send({
          error: "Некорректные данные товара",
          details: parsed.error.flatten()
        });
      }

      const { productId, variantId, quantity } = parsed.data;
      const client = await db.connect();

      try {
        await client.query("BEGIN");

        await client.query(
          `SELECT id
           FROM users
           WHERE id = $1
           FOR UPDATE`,
          [user.id]
        );

        const productResult = await client.query(
          `SELECT id, name, price_dirams
           FROM products
           WHERE id = $1
             AND status = 'active'
             AND is_demo = FALSE
           FOR UPDATE`,
          [productId]
        );

        const product = productResult.rows[0];

        if (!product) {
          await client.query("ROLLBACK");

          return reply.code(404).send({
            error: "Товар не найден или недоступен"
          });
        }

        if (variantId) {
          const variantResult = await client.query(
            `SELECT id, stock_quantity, is_active
             FROM product_variants
             WHERE id = $1
               AND product_id = $2
             FOR UPDATE`,
            [variantId, productId]
          );

          const variant = variantResult.rows[0];

          if (!variant || !variant.is_active) {
            await client.query("ROLLBACK");

            return reply.code(404).send({
              error: "Вариант товара недоступен"
            });
          }

          if (variant.stock_quantity < quantity) {
            await client.query("ROLLBACK");

            return reply.code(409).send({
              error: "Недостаточно товара на складе",
              available: variant.stock_quantity
            });
          }
        }

        let cartResult = await client.query(
          `SELECT id
           FROM carts
           WHERE user_id = $1
             AND is_demo = FALSE
             AND status = 'active'
           ORDER BY created_at DESC
           LIMIT 1
           FOR UPDATE`,
          [user.id]
        );

        let cart = cartResult.rows[0];

        if (!cart) {
          cartResult = await client.query(
            `INSERT INTO carts (user_id, is_demo, status)
             VALUES ($1, FALSE, 'active')
             RETURNING id`,
            [user.id]
          );

          cart = cartResult.rows[0];
        }

        const itemResult = await client.query(
          `INSERT INTO cart_items (
             cart_id,
             product_id,
             variant_id,
             quantity
           )
           VALUES ($1, $2, $3, $4)
           ON CONFLICT (
             cart_id,
             product_id,
             (COALESCE(
               variant_id,
               '00000000-0000-0000-0000-000000000000'::UUID
             ))
           )
           DO UPDATE SET
             quantity = cart_items.quantity + EXCLUDED.quantity,
             updated_at = NOW()
           WHERE cart_items.quantity + EXCLUDED.quantity <= 10000
           RETURNING id, quantity`,
          [
            cart.id,
            productId,
            variantId ?? null,
            quantity
          ]
        );

        if (itemResult.rows.length === 0) {
          await client.query("ROLLBACK");

          return reply.code(409).send({
            error: "Превышено максимальное количество товара"
          });
        }

        await client.query("COMMIT");

        return {
          success: true,
          message: "Товар добавлен в корзину",
          item: itemResult.rows[0]
        };
      } catch (error) {
        await client.query("ROLLBACK");
        request.log.error(error);

        return reply.code(500).send({
          error: "Не удалось добавить товар в корзину"
        });
      } finally {
        client.release();
      }
    }
  );

  app.patch<{ Params: { id: string } }>(
    "/cart/items/:id",
    { preHandler: requireAuth },
    async (request, reply) => {
      const user = request.authUser;

      if (!user) {
        return reply.code(401).send({
          error: "Требуется авторизация"
        });
      }

      const parsedId = uuidSchema.safeParse(request.params.id);
      const parsedBody = updateItemSchema.safeParse(request.body);

      if (!parsedId.success || !parsedBody.success) {
        return reply.code(400).send({
          error: "Некорректные данные запроса"
        });
      }

      const client = await db.connect();

      try {
        await client.query("BEGIN");

        await client.query(
          `SELECT id FROM users WHERE id = $1 FOR UPDATE`,
          [user.id]
        );

        const itemResult = await client.query(
          `SELECT
             ci.id,
             ci.product_id,
             ci.variant_id,
             p.status,
             p.is_demo
           FROM cart_items ci
           JOIN carts c ON c.id = ci.cart_id
           JOIN products p ON p.id = ci.product_id
           WHERE ci.id = $1
             AND c.user_id = $2
             AND c.status = 'active'
             AND c.is_demo = FALSE
           FOR UPDATE OF ci`,
          [parsedId.data, user.id]
        );

        const item = itemResult.rows[0];

        if (
          !item ||
          item.status !== "active" ||
          item.is_demo
        ) {
          await client.query("ROLLBACK");

          return reply.code(404).send({
            error: "Товар в корзине не найден"
          });
        }

        if (item.variant_id) {
          const variantResult = await client.query(
            `SELECT stock_quantity, is_active
             FROM product_variants
             WHERE id = $1
             FOR UPDATE`,
            [item.variant_id]
          );

          const variant = variantResult.rows[0];

          if (
            !variant ||
            !variant.is_active ||
            variant.stock_quantity < parsedBody.data.quantity
          ) {
            await client.query("ROLLBACK");

            return reply.code(409).send({
              error: "Недостаточно товара на складе",
              available: variant?.stock_quantity ?? 0
            });
          }
        }

        const updated = await client.query(
          `UPDATE cart_items
           SET quantity = $1,
               updated_at = NOW()
           WHERE id = $2
           RETURNING id, quantity`,
          [parsedBody.data.quantity, parsedId.data]
        );

        await client.query("COMMIT");

        return {
          success: true,
          item: updated.rows[0]
        };
      } catch (error) {
        await client.query("ROLLBACK");
        request.log.error(error);

        return reply.code(500).send({
          error: "Не удалось изменить количество товара"
        });
      } finally {
        client.release();
      }
    }
  );

  app.delete<{ Params: { id: string } }>(
    "/cart/items/:id",
    { preHandler: requireAuth },
    async (request, reply) => {
      const user = request.authUser;
      const parsedId = uuidSchema.safeParse(request.params.id);

      if (!user) {
        return reply.code(401).send({
          error: "Требуется авторизация"
        });
      }

      if (!parsedId.success) {
        return reply.code(400).send({
          error: "Некорректный ID товара"
        });
      }

      const result = await db.query(
        `DELETE FROM cart_items ci
         USING carts c
         WHERE ci.cart_id = c.id
           AND ci.id = $1
           AND c.user_id = $2
           AND c.status = 'active'
           AND c.is_demo = FALSE
         RETURNING ci.id`,
        [parsedId.data, user.id]
      );

      if (result.rows.length === 0) {
        return reply.code(404).send({
          error: "Товар в корзине не найден"
        });
      }

      return {
        success: true,
        message: "Товар удалён из корзины"
      };
    }
  );
}
