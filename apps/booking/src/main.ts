import { NestFactory } from '@nestjs/core';
import { MicroserviceOptions } from '@nestjs/microservices';
import { QUEUES } from '@passline/contracts';
import { listenerOptions } from '@passline/messaging';
import { BookingModule } from './booking.module';

async function bootstrap() {
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(
    BookingModule,
    listenerOptions(QUEUES.booking),
    );
    await app.listen();
}
void bootstrap();
