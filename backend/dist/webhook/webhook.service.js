"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var WebhookService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.WebhookService = void 0;
const common_1 = require("@nestjs/common");
const bull_1 = require("@nestjs/bull");
const crypto_1 = require("crypto");
const prisma_service_1 = require("../prisma/prisma.service");
let WebhookService = WebhookService_1 = class WebhookService {
    deployQueue;
    prisma;
    logger = new common_1.Logger(WebhookService_1.name);
    constructor(deployQueue, prisma) {
        this.deployQueue = deployQueue;
        this.prisma = prisma;
    }
    verifySignature(payload, signature) {
        const secret = process.env.GITHUB_WEBHOOK_SECRET;
        if (!secret || !signature)
            return false;
        const expected = 'sha256=' + (0, crypto_1.createHmac)('sha256', secret).update(payload).digest('hex');
        try {
            return (0, crypto_1.timingSafeEqual)(Buffer.from(signature), Buffer.from(expected));
        }
        catch {
            return false;
        }
    }
    async handlePush(payload) {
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
        await this.deployQueue.add('run', {
            deploymentId: deployment.id,
            app,
            commitSha,
        }, { attempts: 1, removeOnComplete: false });
        return { queued: true, deploymentId: deployment.id };
    }
};
exports.WebhookService = WebhookService;
exports.WebhookService = WebhookService = WebhookService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, bull_1.InjectQueue)('deploy')),
    __metadata("design:paramtypes", [Object, prisma_service_1.PrismaService])
], WebhookService);
//# sourceMappingURL=webhook.service.js.map