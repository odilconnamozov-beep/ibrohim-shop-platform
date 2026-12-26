import type { FastifyInstance } from "fastify";
import { z } from "zod";
import { db } from "../db/client.js";

const querySchema = z.object({
  category: z.string().uuid().optional(),
  search: z.string().trim().max(100).optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(20)
});

export async function productRoutes(app: FastifyInstance) {
  app.get("/products", async (request, reply) => {
    const parsed = querySchema.safeParse(request.query);

    if (!parsed.success) {
      return reply.code(400).send({
        error: "Некорректные параметры запроса",
        details: parsed.error.flatten()
      });
    }

    const { category, search, page, limit } = parsed.data;
    const offset = (page - 1) * limit;

    const values: unknown[] = [];
    const conditions = [
      "p.status = 'active'",
      "p.is_demo = FALSE"
    ];

    if (category) {
      values.push(category);
      conditions.push(`p.category_id = $${values.length}`);
    }

    if (search) {
      values.push(`%${search}%`);
      conditions.push(
        `(p.name ILIKE $${values.length} OR p.description ILIKE $${values.length})`
      );
    }

    const where = conditions.join(" AND ");

    const countResult = await db.query(
      `SELECT COUNT(*)::int AS total
       FROM products p
       WHERE ${where}`,
      values
    );

    values.push(limit);
    const limitPosition = values.length;

    values.push(offset);
    const offsetPosition = values.length;

    const result = await db.query(
      `SELECT
         p.id,
         p.name,
         p.description,
         p.price_dirams,
         p.is_demo,
         p.category_id,
         c.name_ru AS category_name,
         b.name AS brand_name,
         COALESCE(
           (
             SELECT json_agg(
               json_build_object(
                 'id', pi.id,
                 'url', pi.image_url,
                 'sortOrder', pi.sort_order
               )
               ORDER BY pi.sort_order
             )
             FROM product_images pi
             WHERE pi.product_id = p.id
           ),
           '[]'::json
         ) AS images
       FROM products p
       JOIN categories c ON c.id = p.category_id
       LEFT JOIN brands b ON b.id = p.brand_id
       WHERE ${where}
       ORDER BY p.created_at DESC
       LIMIT $${limitPosition}
       OFFSET $${offsetPosition}`,
      values
    );

    return {
      products: result.rows,
      pagination: {
        page,
        limit,
        total: countResult.rows[0].total,
        pages: Math.ceil(countResult.rows[0].total / limit)
      }
    };
  });

  app.get<{ Params: { id: string } }>(
    "/products/:id",
    async (request, reply) => {
      const idSchema = z.string().uuid();
      const parsedId = idSchema.safeParse(request.params.id);

      if (!parsedId.success) {
        return reply.code(400).send({
          error: "Некорректный ID товара"
        });
      }

      const result = await db.query(
        `SELECT
           p.id,
           p.name,
           p.description,
           p.price_dirams,
           p.is_demo,
           p.category_id,
           c.name_ru AS category_name,
           b.name AS brand_name,
           COALESCE(
             (
               SELECT json_agg(
                 json_build_object(
                   'id', pi.id,
                   'url', pi.image_url,
                   'sortOrder', pi.sort_order
                 )
                 ORDER BY pi.sort_order
               )
               FROM product_images pi
               WHERE pi.product_id = p.id
             ),
             '[]'::json
           ) AS images,
           COALESCE(
             (
               SELECT json_agg(
                 json_build_object(
                   'id', pv.id,
                   'sku', pv.sku,
                   'attributes', pv.attributes,
                   'priceDirams', pv.price_dirams,
                   'stockQuantity', pv.stock_quantity
                 )
               )
               FROM product_variants pv
               WHERE pv.product_id = p.id
                 AND pv.is_active = TRUE
             ),
             '[]'::json
           ) AS variants
         FROM products p
         JOIN categories c ON c.id = p.category_id
         LEFT JOIN brands b ON b.id = p.brand_id
         WHERE p.id = $1
           AND p.status = 'active'
           AND p.is_demo = FALSE`,
        [parsedId.data]
      );

      if (result.rows.length === 0) {
        return reply.code(404).send({
          error: "Товар не найден"
        });
      }

      return {
        product: result.rows[0]
      };
    }
  );
}
