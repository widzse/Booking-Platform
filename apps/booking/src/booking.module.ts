import { Module } from '@nestjs/common';
import { EventBusModule } from '@passline/messaging';
import { BookingController } from './booking.controller';
import { BookingService } from './booking.service';

@Module({
  imports: [EventBusModule],
  controllers: [BookingController],
  providers: [BookingService],
})
export class BookingModule {}
