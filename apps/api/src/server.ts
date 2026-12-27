
import "dotenv/config";

import Fastify from "fastify";
import cors from "@fastify/cors";
import helmet from "@fastify/helmet";

import { env } from "./config/env.js";
import { db } from "./db/client.js";

import { healthRoutes } from "./routes/health.js";
import { authRoutes } from "./routes/auth.js";
import { productRoutes } from "./routes/products.js";
import { categoryRoutes } from "./routes/categories.js";
import { cartRoutes } from "./routes/cart.js";

const app = Fastify({
  logger: {
    level: env.LOG_LEVEL
  },
  trustProxy: true
});

app.decorateRequest("authUser", null);

await app.register(helmet);

await app.register(cors, {
  origin: env.CORS_ORIGIN
    ? env.CORS_ORIGIN
        .split(",")
        .map((origin) => origin.trim())
    : false,
  credentials: true
});

await app.register(healthRoutes);

await app.register(
  async (api) => {
    await api.register(healthRoutes);
    await api.register(authRoutes);
    await api.register(productRoutes);
    await api.register(categoryRoutes);
    await api.register(cartRoutes);
  },
  {
    prefix: env.API_PREFIX
  }
);

app.addHook("onClose", async () => {
  await db.end();
});

async function start(): Promise<void> {
  try {
    await app.listen({
      port: env.API_PORT,
      host: env.API_HOST
    });

    app.log.info("IBROHIM SHOP API started");
  } catch (error) {
    app.log.error(error);
    process.exit(1);
  }
}

await start();
