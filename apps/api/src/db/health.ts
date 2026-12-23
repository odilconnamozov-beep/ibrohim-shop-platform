import { checkDatabaseConnection } from "./client.js";

export async function getDatabaseHealth() {
  const connected = await checkDatabaseConnection();

  return {
    status: connected ? "ok" : "unavailable",
    database: "postgresql"
  };
}
