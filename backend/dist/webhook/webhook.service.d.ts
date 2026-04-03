import type { Queue } from 'bull';
import { PrismaService } from '../prisma/prisma.service';
import { GitHubWebhookPayload } from '../types';
export declare class WebhookService {
    private deployQueue;
    private prisma;
    private readonly logger;
    constructor(deployQueue: Queue, prisma: PrismaService);
    verifySignature(payload: string, signature: string): boolean;
    handlePush(payload: GitHubWebhookPayload): Promise<{
        skipped: boolean;
        reason: string;
        queued?: undefined;
        deploymentId?: undefined;
    } | {
        queued: boolean;
        deploymentId: string;
        skipped?: undefined;
        reason?: undefined;
    }>;
}
