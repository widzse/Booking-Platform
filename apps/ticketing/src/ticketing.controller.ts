import { Controller, Get } from '@nestjs/common';
import { TicketingService } from './ticketing.service';
import { MessagePattern } from '@nestjs/microservices';
import { PATTERNS } from '@passline/contracts';

@Controller()
export class TicketingController {
  constructor(private readonly ticketingService: TicketingService) {}

  @Get()
  getHello(): string {
    return this.ticketingService.getHello();
  }

  @MessagePattern(PATTERNS.ticketingPing)
  ping() {
    return { service: 'ticketing', status: 'ok' };
  }
}
