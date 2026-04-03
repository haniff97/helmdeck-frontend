import {
  Controller,
  Post,
  Headers,
  Body,
  HttpCode,
  UnauthorizedException,
  Logger,
} from '@nestjs/common';
import { WebhookService } from './webhook.service';
import { GitHubWebhookPayload } from '../types';

@Controller('webhooks')
export class WebhookController {
  private readonly logger = new Logger(WebhookController.name);

  constructor(private readonly webhookService: WebhookService) {}

  @Post('github')
  @HttpCode(200)
  async handleGithub(
    @Headers('x-hub-signature-256') signature: string,
    @Headers('x-github-event') event: string,
    @Body() payload: GitHubWebhookPayload,
  ) {
    const valid = this.webhookService.verifySignature(
      JSON.stringify(payload),
      signature,
    );
    if (!valid) {
      this.logger.warn('Invalid webhook signature rejected');
      throw new UnauthorizedException('Invalid signature');
    }
    if (event !== 'push') return { ignored: true, event };
    return this.webhookService.handlePush(payload);
  }
}
