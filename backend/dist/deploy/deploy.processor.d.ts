import type { Job } from 'bull';
import { HelmExecutor } from './helm.executor';
import { PrismaService } from '../prisma/prisma.service';
import { NotifyService } from '../notify/notify.service';
import { DeployGateway } from '../gateway/deploy.gateway';
import { AppConfig } from '../types';
export declare class DeployProcessor {
    private helm;
    private prisma;
    private notify;
    private gateway;
    private readonly logger;
    constructor(helm: HelmExecutor, prisma: PrismaService, notify: NotifyService, gateway: DeployGateway);
    handleDeploy(job: Job<{
        deploymentId: string;
        app: AppConfig;
        commitSha: string;
    }>): Promise<void>;
}
