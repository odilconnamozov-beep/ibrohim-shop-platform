
import type { Bot } from "grammy";

export function registerShutdown(bot: Bot): void {
  const shutdown = async (signal: string): Promise<void> => {
    console.log(`Received ${signal}. Stopping IBROHIM SHOP bot...`);

    await bot.stop();
    process.exit(0);
  };

  process.once("SIGINT", () => {
    void shutdown("SIGINT");
  });

  process.once("SIGTERM", () => {
    void shutdown("SIGTERM");
  });
}
 
