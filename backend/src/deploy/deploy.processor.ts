import { Processor, Process } from '@nestjs/bull';
import type { Job } from 'bull';
import { Logger } from '@nestjs/common';
import { HelmExecutor } from './helm.executor';
import { PrismaService } from '../prisma/prisma.service';
import { NotifyService } from '../notify/notify.service';
import { DeployGateway } from '../gateway/deploy.gateway';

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
  async handleDeploy(job: Job<{
    deploymentId: string;
    app: any;
    commitSha: string;
  }>) {
    const { deploymentId, app, commitSha } = job.data;

    await this.prisma.deployment.update({
      where: { id: deploymentId },
      data: { status: 'RUNNING' },
    });
    this.gateway.emit('deployment:update', { deploymentId, status: 'RUNNING' });

    try {
      const { stdout, duration } = await this.helm.upgrade({
        release: app.name,
        chart: app.helmChart,
        namespace: app.namespace,
        set: { 'image.tag': commitSha.slice(0, 7) },
      });

      await this.prisma.deployment.update({
        where: { id: deploymentId },
        data: { status: 'DEPLOYED', logs: stdout, duration },
      });
      this.gateway.emit('deployment:update', { deploymentId, status: 'DEPLOYED' });
      await this.notify.send(
        `✅ *${app.name}* deployed\n` +
        `Commit: \`${commitSha.slice(0, 7)}\`\n` +
        `Duration: ${(duration / 1000).toFixed(1)}s`,
      );
    } catch (err) {
      this.logger.error(`Deploy failed: ${err.message}`);
      await this.prisma.deployment.update({
        where: { id: deploymentId },
        data: { status: 'FAILED', logs: err.message },
      });
      this.gateway.emit('deployment:update', { deploymentId, status: 'FAILED' });
      await this.notify.send(
        `❌ *${app.name}* FAILED\n` +
        `Commit: \`${commitSha.slice(0, 7)}\`\n` +
        `Helm rolled back automatically.\n` +
        `\`${err.message.slice(0, 200)}\``,
      );
    }
  }
}
