import "dotenv/config";

import { env } from "../config/env.js";
import { db } from "./client.js";
import { runMigrations } from "./migrate.js";

// Without a URL, pg silently falls back to localhost.
if (!env.DATABASE_URL) {
  throw new Error("DATABASE_URL is not configured");
}

try {
  await runMigrations();
  console.log("Migrations are up to date");
} finally {
  await db.end();
}
