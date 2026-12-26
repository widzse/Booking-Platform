import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions } from '@nestjs/microservices';
import { QUEUES } from '@passline/contracts';
import { listenerOptions } from '@passline/messaging';
import { NotificationsModule } from './notifications.module';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    NotificationsModule, 
    listenerOptions(QUEUES.notifications)
  );
  await app.listen();
}
void bootstrap();

