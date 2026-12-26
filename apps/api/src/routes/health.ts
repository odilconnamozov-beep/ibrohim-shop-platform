import type { FastifyInstance } from "fastify";

import { getDatabaseHealth } from "../db/health.js";

export async function healthRoutes(app: FastifyInstance) {
  app.get("/health", async () => ({
    status: "ok",
    service: "ibrohim-api",
    timestamp: new Date().toISOString()
  }));

  app.get("/health/database", async (_request, reply) => {
    const database = await getDatabaseHealth();

    if (database.status !== "ok") {
      return reply.code(503).send(database);
    }

    return database;
  });
}
