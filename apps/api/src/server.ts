import "dotenv/config";

import Fastify from "fastify";
import cors from "@fastify/cors";
import helmet from "@fastify/helmet";

const app = Fastify({
  logger: true,
  trustProxy: false
});

const PORT = Number(process.env.API_PORT ?? 4000);
const HOST = process.env.API_HOST ?? "0.0.0.0";
const API_PREFIX = process.env.API_PREFIX ?? "/api/v1";

await app.register(helmet);

await app.register(cors, {
  origin: false
});

app.get("/health", async () => ({
  status: "ok",
  service: "ibrohim-api",
  timestamp: new Date().toISOString()
}));

app.get(`${API_PREFIX}/health`, async () => ({
  status: "ok",
  service: "ibrohim-api",
  version: "1.0.0"
}));

const start = async () => {
  try {
    await app.listen({
      port: PORT,
      host: HOST
    });

    app.log.info("IBROHIM SHOP API started");
  } catch (error) {
    app.log.error(error);
    process.exit(1);
  }
};

await start();
