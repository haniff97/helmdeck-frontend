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
var DeployProcessor_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.DeployProcessor = void 0;
const bull_1 = require("@nestjs/bull");
const common_1 = require("@nestjs/common");
const helm_executor_1 = require("./helm.executor");
const prisma_service_1 = require("../prisma/prisma.service");
const notify_service_1 = require("../notify/notify.service");
const deploy_gateway_1 = require("../gateway/deploy.gateway");
let DeployProcessor = DeployProcessor_1 = class DeployProcessor {
    helm;
    prisma;
    notify;
    gateway;
    logger = new common_1.Logger(DeployProcessor_1.name);
    constructor(helm, prisma, notify, gateway) {
        this.helm = helm;
        this.prisma = prisma;
        this.notify = notify;
        this.gateway = gateway;
    }
    async handleDeploy(job) {
        const { deploymentId, app, commitSha } = job.data;
        await this.prisma.deployment.update({
            where: { id: deploymentId },
            data: { status: 'RUNNING' },
        });
        this.gateway.emit('deployment:update', { deploymentId, status: 'RUNNING' });
        try {
            const helmSets = {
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
            await this.notify.send(`✅ *${app.name}* deployed\n` +
                `Commit: \`${commitSha.slice(0, 7)}\`\n` +
                `Duration: ${(duration / 1000).toFixed(1)}s`);
        }
        catch (err) {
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
            await this.notify.send(`❌ *${app.name}* FAILED\n` +
                `Commit: \`${commitSha.slice(0, 7)}\`\n` +
                `Helm rolled back automatically.\n` +
                `\`${message.slice(0, 200)}\``);
        }
    }
};
exports.DeployProcessor = DeployProcessor;
__decorate([
    (0, bull_1.Process)('run'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], DeployProcessor.prototype, "handleDeploy", null);
exports.DeployProcessor = DeployProcessor = DeployProcessor_1 = __decorate([
    (0, bull_1.Processor)('deploy'),
    __metadata("design:paramtypes", [helm_executor_1.HelmExecutor,
        prisma_service_1.PrismaService,
        notify_service_1.NotifyService,
        deploy_gateway_1.DeployGateway])
], DeployProcessor);
//# sourceMappingURL=deploy.processor.js.map