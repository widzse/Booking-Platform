import { Controller, Inject, Logger } from '@nestjs/common';
import { ClientProxy, EventPattern, MessagePattern, Payload } from '@nestjs/microservices';
import { EVENTS, PATTERNS } from '@passline/contracts';
import { createEvent, EVENT_BUS } from '@passline/messaging';
import type { DomainEvent } from '@passline/messaging';
import { firstValueFrom } from 'rxjs';

@Controller()
export class BookingController {
  private readonly logger = new Logger(BookingController.name);

  constructor(@Inject(EVENT_BUS) private readonly bus: ClientProxy) {}

  @MessagePattern(PATTERNS.bookingPing)
  ping() {
    return { service: 'booking', status: 'ok' };
  }

  @EventPattern(EVENTS.paymentSucceeded)
  async on(@Payload() event: DomainEvent) {
    this.logger.log(`received ${event.type} [${event.correlationId}]`);
    const next = createEvent(EVENTS.orderConfirmed, 'booking', event.payload, event);
    await firstValueFrom(this.bus.emit(next.type, next));
  }
}
