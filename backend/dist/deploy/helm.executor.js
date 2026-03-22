"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var HelmExecutor_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.HelmExecutor = void 0;
const common_1 = require("@nestjs/common");
const child_process_1 = require("child_process");
const util_1 = require("util");
const exec = (0, util_1.promisify)(child_process_1.execFile);
let HelmExecutor = HelmExecutor_1 = class HelmExecutor {
    logger = new common_1.Logger(HelmExecutor_1.name);
    async upgrade(opts) {
        const start = Date.now();
        const args = [
            'upgrade', '--install', opts.release, opts.chart,
            '--namespace', opts.namespace,
            '--create-namespace',
            '--atomic',
            '--timeout', '3m',
            '--wait',
        ];
        if (opts.set) {
            for (const [k, v] of Object.entries(opts.set)) {
                args.push('--set', `${k}=${v}`);
            }
        }
        this.logger.log(`helm ${args.join(' ')}`);
        const { stdout } = await exec('helm', args);
        return { stdout, duration: Date.now() - start };
    }
    async rollback(release, namespace) {
        const { stdout } = await exec('helm', [
            'rollback', release, '--namespace', namespace, '--wait',
        ]);
        return stdout;
    }
};
exports.HelmExecutor = HelmExecutor;
exports.HelmExecutor = HelmExecutor = HelmExecutor_1 = __decorate([
    (0, common_1.Injectable)()
], HelmExecutor);
//# sourceMappingURL=helm.executor.js.map