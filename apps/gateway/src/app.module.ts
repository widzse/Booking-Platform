import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { QUEUES, RMQ_URL, SERVICES } from '@passline/contracts';
import { AppController } from './app.controller';
import { AppService } from './app.service';

@Module({
  imports: [
    ClientsModule.register(
      SERVICES.map((name) => ({
        name,
        transport: Transport.RMQ as const,
        options: {
          urls: [RMQ_URL],
          queue: QUEUES[name],
          queueOptions: { durable: true },
        },
      })),
    ),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
