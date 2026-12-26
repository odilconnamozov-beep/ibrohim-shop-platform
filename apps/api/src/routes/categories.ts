
import type { FastifyInstance } from "fastify";
import { db } from "../db/client.js";

export async function categoryRoutes(app: FastifyInstance) {
  app.get("/categories", async () => {
    const result = await db.query(
      `SELECT
         id,
         parent_id,
         name_ru,
         name_tj,
         slug,
         sort_order
       FROM categories
       WHERE is_active = TRUE
       ORDER BY sort_order ASC, name_ru ASC`
    );

    return {
      categories: result.rows
    };
  });
}
