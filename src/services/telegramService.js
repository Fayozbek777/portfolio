import { sendToTelegram } from "./send";

export const telegramService = {
  async sendMessage(data) {
    return sendToTelegram(data);
  },
};

