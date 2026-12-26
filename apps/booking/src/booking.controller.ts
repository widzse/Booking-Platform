import { Controller, Get } from '@nestjs/common';
import { BookingService } from './booking.service';
import { MessagePattern } from '@nestjs/microservices';
import { PATTERNS } from '@passline/contracts';

@Controller()
export class BookingController {
  constructor(private readonly bookingService: BookingService) {}

  @Get()
  getHello(): string {
    return this.bookingService.getHello();
  }

  @MessagePattern(PATTERNS.bookingPing)
  ping() {
    return { service: 'booking', status: 'ok' };
  }
}
