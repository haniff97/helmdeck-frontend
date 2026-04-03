import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors({ origin: '*' });
  await app.listen(process.env.PORT || 3100);
  console.log(`HelmDeck backend running on port ${process.env.PORT || 3100}`);
}
void bootstrap();
