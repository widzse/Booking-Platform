import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { QUEUES, RMQ_URL } from '@passline/contracts';
import { CatalogModule } from './catalog.module';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(CatalogModule, {
    transport: Transport.RMQ,
    options: {
      urls: [RMQ_URL],
      queue: QUEUES.catalog,
      queueOptions: { durable: true },
    },
  });
  await app.listen();
}
void bootstrap();
