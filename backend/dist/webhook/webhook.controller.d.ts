import { WebhookService } from './webhook.service';
import { GitHubWebhookPayload } from '../types';
export declare class WebhookController {
    private readonly webhookService;
    private readonly logger;
    constructor(webhookService: WebhookService);
    handleGithub(signature: string, event: string, payload: GitHubWebhookPayload): Promise<{
        skipped: boolean;
        reason: string;
        queued?: undefined;
        deploymentId?: undefined;
    } | {
        queued: boolean;
        deploymentId: string;
        skipped?: undefined;
        reason?: undefined;
    } | {
        ignored: boolean;
        event: string;
    }>;
}
