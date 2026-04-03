import { Injectable, Logger } from '@nestjs/common';
import { InjectQueue } from '@nestjs/bull';
import type { Queue } from 'bull';
import { createHmac, timingSafeEqual } from 'crypto';
import { PrismaService } from '../prisma/prisma.service';
import { GitHubWebhookPayload } from '../types';

@Injectable()
export class WebhookService {
  private readonly logger = new Logger(WebhookService.name);

  constructor(
    @InjectQueue('deploy') private deployQueue: Queue,
    private prisma: PrismaService,
  ) {}

  verifySignature(payload: string, signature: string): boolean {
    const secret = process.env.GITHUB_WEBHOOK_SECRET;
    if (!secret || !signature) return false;
    const expected =
      'sha256=' + createHmac('sha256', secret).update(payload).digest('hex');
    try {
      return timingSafeEqual(Buffer.from(signature), Buffer.from(expected));
    } catch {
      return false;
    }
  }

  async handlePush(payload: GitHubWebhookPayload) {
    const repo = payload.repository?.full_name;
    const branch = payload.ref?.replace('refs/heads/', '');
    const commitSha = payload.after;
    const commitMsg = payload.head_commit?.message;
    const commitAuthor = payload.head_commit?.author?.name;

    if (!repo || !branch || !commitSha) {
      this.logger.warn(`Invalid push payload from GitHub: ${repo}@${branch}`);
      return { skipped: true, reason: 'Invalid payload' };
    }

    this.logger.log(`Push: ${repo}@${branch} — ${commitSha.slice(0, 7)}`);

    const app = await this.prisma.app.findFirst({
      where: { repo, branch },
    });

    if (!app) {
      this.logger.warn(`No app registered for ${repo}@${branch}`);
      return { skipped: true, reason: 'No app registered' };
    }

    const deployment = await this.prisma.deployment.create({
      data: {
        appId: app.id,
        commitSha,
        commitMsg,
        commitAuthor,
        status: 'PENDING',
      },
    });

    await this.deployQueue.add(
      'run',
      {
        deploymentId: deployment.id,
        app,
        commitSha,
      },
      { attempts: 1, removeOnComplete: false },
    );

    return { queued: true, deploymentId: deployment.id };
  }
}
