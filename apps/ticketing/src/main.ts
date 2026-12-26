import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions, Transport } from '@nestjs/microservices';
import { QUEUES, RMQ_URL } from '@passline/contracts';
import { TicketingModule } from './ticketing.module';


async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(TicketingModule, {
    transport: Transport.RMQ,
    options: {
      urls: [RMQ_URL],
      queue: QUEUES.ticketing,
      queueOptions: { durable: true },
    },
  });
  await app.listen();
}
void bootstrap();
