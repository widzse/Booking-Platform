import { Module } from '@nestjs/common';
import { EventBusModule } from '@passline/messaging';
import { TicketingController } from './ticketing.controller';
import { TicketingService } from './ticketing.service';
import { DatabaseModule } from '@passline/database';

@Module({
  imports: [EventBusModule],
  controllers: [TicketingController],
  providers: [TicketingService],
})
export class TicketingModule {}
