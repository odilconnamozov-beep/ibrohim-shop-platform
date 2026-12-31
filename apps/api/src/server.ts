import "dotenv/config";

import { spawn, type ChildProcess } from "node:child_process";
import { resolve } from "node:path";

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
    level: env.LOG_LEVEL,
  },
  trustProxy: true,
});

app.decorateRequest("authUser", null);

await app.register(helmet);

await app.register(cors, {
  origin: env.CORS_ORIGIN
    ? env.CORS_ORIGIN.split(",").map((origin) => origin.trim())
    : false,
  credentials: true,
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
    prefix: env.API_PREFIX,
  },
);

app.addHook("onClose", async () => {
  await db.end();
});

let botProcess: ChildProcess | null = null;
let shuttingDown = false;

async function shutdown(
  signal: NodeJS.Signals,
  exitCode = 0,
): Promise<void> {
  if (shuttingDown) return;

  shuttingDown = true;

  app.log.info(`Stopping IBROHIM SHOP: ${signal}`);

  if (botProcess && !botProcess.killed) {
    botProcess.kill(signal);
  }

  try {
    await app.close();
  } catch (error) {
    app.log.error(error);
    exitCode = 1;
  }

  if (exitCode !== 0) {
    process.exitCode = exitCode;
  }
}

function startBot(): void {
  const botEntry = resolve(
    process.cwd(),
    "../../apps/bot/dist/index.js",
  );

  app.log.info({ botEntry }, "Starting IBROHIM SHOP Telegram bot...");

  botProcess = spawn(
    process.execPath,
    [botEntry],
    {
      cwd: resolve(process.cwd(), "../.."),
      env: process.env,
      stdio: "inherit",
    },
  );

  botProcess.once("error", (error) => {
    app.log.error(error, "Failed to start Telegram bot");
    void shutdown("SIGTERM", 1);
  });

  botProcess.once("exit", (code, signal) => {
    if (shuttingDown) return;

    app.log.error(
      { code, signal },
      "Telegram bot stopped unexpectedly",
    );

    void shutdown("SIGTERM", 1);
  });
}

process.once("SIGINT", () => {
  void shutdown("SIGINT");
});

process.once("SIGTERM", () => {
  void shutdown("SIGTERM");
});

async function start(): Promise<void> {
  try {
    await app.listen({
      port: env.API_PORT,
      host: env.API_HOST,
    });

    app.log.info("IBROHIM SHOP API started");
  } catch (error) {
    app.log.error(error);
    process.exit(1);
  }
}

await start();

// Set RUN_EMBEDDED_BOT=false when the bot runs as its own service.
if (env.RUN_EMBEDDED_BOT?.trim().toLowerCase() === "false") {
  app.log.info("Embedded Telegram bot is disabled");
} else {
  startBot();
}
