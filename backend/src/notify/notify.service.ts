import { Injectable, Logger } from '@nestjs/common';
import axios from 'axios';

@Injectable()
export class NotifyService {
  private readonly logger = new Logger(NotifyService.name);

  async send(message: string): Promise<void> {
    const token = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;
    if (!token || !chatId) {
      this.logger.warn('Telegram not configured, skipping');
      return;
    }
    try {
      await axios.post(`https://api.telegram.org/bot${token}/sendMessage`, {
        chat_id: chatId,
        text: message,
        parse_mode: 'Markdown',
      });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : String(err);
      this.logger.error(`Telegram failed: ${message}`);
    }
  }
}
