import { Bot } from "grammy";
import { registerShutdown } from "./shutdown.js";

const token = process.env.TELEGRAM_BOT_TOKEN;

if (!token) {
  throw new Error("TELEGRAM_BOT_TOKEN is not configured");
}

const bot = new Bot(token);

registerShutdown(bot);

bot.command("start", async (ctx) => {
  await ctx.reply(
    "Добро пожаловать в IBROHIM SHOP!\n\nВыберите нужный раздел:",
    {
      reply_markup: {
        keyboard: [
          [{ text: "🛍 Каталог" }, { text: "🛒 Корзина" }],
          [{ text: "📦 Мои заказы" }, { text: "👤 Профиль" }],
          [{ text: "💬 Поддержка" }],
        ],
        resize_keyboard: true,
      },
    },
  );
});

bot.hears("🛍 Каталог", async (ctx) => {
  await ctx.reply("Каталог IBROHIM SHOP скоро будет доступен.");
});

bot.hears("🛒 Корзина", async (ctx) => {
  await ctx.reply("Ваша корзина пока пуста.");
});

bot.hears("📦 Мои заказы", async (ctx) => {
  await ctx.reply("У вас пока нет заказов.");
});

bot.hears("👤 Профиль", async (ctx) => {
  await ctx.reply("Раздел профиля скоро будет доступен.");
});

bot.hears("💬 Поддержка", async (ctx) => {
  await ctx.reply("Поддержка IBROHIM SHOP скоро будет доступна.");
});

bot.catch((error) => {
  console.error("Telegram bot error:", error);
});

bot.start({
  onStart: (info) => {
    console.log(`IBROHIM SHOP bot connected to Telegram as @${info.username}`);
  },
});
