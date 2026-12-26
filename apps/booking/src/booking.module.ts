import { Module } from '@nestjs/common';
import { EventBusModule } from '@passline/messaging';
import { BookingController } from './booking.controller';
import { BookingService } from './booking.service';
import { DatabaseModule } from '@passline/database';

@Module({
  imports: [EventBusModule, DatabaseModule.forService('booking')],
  controllers: [BookingController],
  providers: [BookingService],
})
export class BookingModule {}
