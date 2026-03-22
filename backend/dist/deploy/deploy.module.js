"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.DeployModule = void 0;
const common_1 = require("@nestjs/common");
const bull_1 = require("@nestjs/bull");
const deploy_processor_1 = require("./deploy.processor");
const helm_executor_1 = require("./helm.executor");
const notify_module_1 = require("../notify/notify.module");
const gateway_module_1 = require("../gateway/gateway.module");
let DeployModule = class DeployModule {
};
exports.DeployModule = DeployModule;
exports.DeployModule = DeployModule = __decorate([
    (0, common_1.Module)({
        imports: [
            bull_1.BullModule.registerQueue({ name: 'deploy' }),
            notify_module_1.NotifyModule,
            gateway_module_1.GatewayModule,
        ],
        providers: [deploy_processor_1.DeployProcessor, helm_executor_1.HelmExecutor],
        exports: [helm_executor_1.HelmExecutor],
    })
], DeployModule);
//# sourceMappingURL=deploy.module.js.map