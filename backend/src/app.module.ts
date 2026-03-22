import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bull';
import { PrismaModule } from './prisma/prisma.module';
import { WebhookModule } from './webhook/webhook.module';
import { DeployModule } from './deploy/deploy.module';
import { NotifyModule } from './notify/notify.module';
import { GatewayModule } from './gateway/gateway.module';
import { AppsController } from './apps/apps.controller';
import { HistoryController } from './history/history.controller';

@Module({
  imports: [
    BullModule.forRoot({
      redis: {
        host: process.env.REDIS_HOST || '172.17.0.1',
        port: parseInt(process.env.REDIS_PORT ?? '6379'),
      },
    }),
    PrismaModule,
    WebhookModule,
    DeployModule,
    NotifyModule,
    GatewayModule,
  ],
  controllers: [AppsController, HistoryController],
})
export class AppModule {}
