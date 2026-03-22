"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const bull_1 = require("@nestjs/bull");
const prisma_module_1 = require("./prisma/prisma.module");
const webhook_module_1 = require("./webhook/webhook.module");
const deploy_module_1 = require("./deploy/deploy.module");
const notify_module_1 = require("./notify/notify.module");
const gateway_module_1 = require("./gateway/gateway.module");
const apps_controller_1 = require("./apps/apps.controller");
const history_controller_1 = require("./history/history.controller");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            bull_1.BullModule.forRoot({
                redis: {
                    host: process.env.REDIS_HOST || '172.17.0.1',
                    port: parseInt(process.env.REDIS_PORT ?? '6379'),
                },
            }),
            prisma_module_1.PrismaModule,
            webhook_module_1.WebhookModule,
            deploy_module_1.DeployModule,
            notify_module_1.NotifyModule,
            gateway_module_1.GatewayModule,
        ],
        controllers: [apps_controller_1.AppsController, history_controller_1.HistoryController],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map