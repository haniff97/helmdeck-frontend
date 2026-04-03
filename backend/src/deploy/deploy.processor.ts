import { Processor, Process } from '@nestjs/bull';
import type { Job } from 'bull';
import { Logger } from '@nestjs/common';
import { HelmExecutor } from './helm.executor';
import { PrismaService } from '../prisma/prisma.service';
import { NotifyService } from '../notify/notify.service';
import { DeployGateway } from '../gateway/deploy.gateway';
import { AppConfig } from '../types';

@Processor('deploy')
export class DeployProcessor {
  private readonly logger = new Logger(DeployProcessor.name);

  constructor(
    private helm: HelmExecutor,
    private prisma: PrismaService,
    private notify: NotifyService,
    private gateway: DeployGateway,
  ) {}

  @Process('run')
  async handleDeploy(
    job: Job<{
      deploymentId: string;
      app: AppConfig;
      commitSha: string;
    }>,
  ) {
    const { deploymentId, app, commitSha } = job.data;

    await this.prisma.deployment.update({
      where: { id: deploymentId },
      data: { status: 'RUNNING' },
    });
    this.gateway.emit('deployment:update', { deploymentId, status: 'RUNNING' });

    try {
      const helmSets: Record<string, string> = {
        'image.tag': commitSha.slice(0, 7),
      };

      if (app.imageRepo) {
        helmSets['image.repository'] = app.imageRepo;
      }

      const { stdout, duration } = await this.helm.upgrade({
        release: app.name,
        chart: app.helmChart,
        namespace: app.namespace,
        repo: app.repo,
        commitSha,
        set: helmSets,
      });

      await this.prisma.deployment.update({
        where: { id: deploymentId },
        data: { status: 'DEPLOYED', logs: stdout, duration },
      });
      this.gateway.emit('deployment:update', {
        deploymentId,
        status: 'DEPLOYED',
      });
      await this.notify.send(
        `✅ *${app.name}* deployed\n` +
          `Commit: \`${commitSha.slice(0, 7)}\`\n` +
          `Duration: ${(duration / 1000).toFixed(1)}s`,
      );
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : String(err);
      this.logger.error(`Deploy failed: ${message}`);
      await this.prisma.deployment.update({
        where: { id: deploymentId },
        data: { status: 'FAILED', logs: message },
      });
      this.gateway.emit('deployment:update', {
        deploymentId,
        status: 'FAILED',
      });
      await this.notify.send(
        `❌ *${app.name}* FAILED\n` +
          `Commit: \`${commitSha.slice(0, 7)}\`\n` +
          `Helm rolled back automatically.\n` +
          `\`${message.slice(0, 200)}\``,
      );
    }
  }
}
