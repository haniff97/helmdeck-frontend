import { Module } from '@nestjs/common';
import { DeployGateway } from './deploy.gateway';

@Module({
  providers: [DeployGateway],
  exports: [DeployGateway],
})
export class GatewayModule {}
