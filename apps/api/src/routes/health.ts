import type { FastifyInstance } from "fastify";

export async function healthRoutes(app: FastifyInstance) {
  app.get("/health", async () => ({
    status: "ok",
    service: "ibrohim-api",
    timestamp: new Date().toISOString()
  }));
}
