import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bull';
import { DeployProcessor } from './deploy.processor';
import { HelmExecutor } from './helm.executor';
import { NotifyModule } from '../notify/notify.module';
import { GatewayModule } from '../gateway/gateway.module';

@Module({
  imports: [
    BullModule.registerQueue({ name: 'deploy' }),
    NotifyModule,
    GatewayModule,
  ],
  providers: [DeployProcessor, HelmExecutor],
  exports: [HelmExecutor],
})
export class DeployModule {}
