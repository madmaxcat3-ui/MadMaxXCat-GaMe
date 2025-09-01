const TelegramBot = require('node-telegram-bot-api');
require('dotenv').config();

const token = process.env.BOT_TOKEN;
const bot = new TelegramBot(token, { polling: true });

const GAME_SHORT_NAME = process.env.GAME_SHORT_NAME || "MadMaxCatGame";

bot.onText(/\/start/, (msg) => {
  bot.sendGame(msg.chat.id, GAME_SHORT_NAME);
});

bot.on('callback_query', function (query) {
  if (query.game_short_name !== GAME_SHORT_NAME) {
    bot.answerCallbackQuery(query.id, { text: "Juego incorrecto." });
  } else {
    bot.answerCallbackQuery(query.id, { url: process.env.GAME_URL });
  }
});