import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions } from '@nestjs/microservices';
import { QUEUES } from '@passline/contracts';
import { listenerOptions } from '@passline/messaging';
import { TicketingModule } from './ticketing.module';


async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    TicketingModule, 
    listenerOptions(QUEUES.ticketing)
  );
  await app.listen();
}
void bootstrap();
