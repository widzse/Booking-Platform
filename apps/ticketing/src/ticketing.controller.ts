import { Controller, Inject, Logger } from '@nestjs/common';
import { ClientProxy, EventPattern, MessagePattern, Payload } from '@nestjs/microservices';
import { EVENTS, PATTERNS } from '@passline/contracts';
import { createEvent, EVENT_BUS } from '@passline/messaging';
import type { DomainEvent } from '@passline/messaging';
import { firstValueFrom } from 'rxjs';

@Controller()
export class TicketingController {
private readonly logger = new Logger(TicketingController.name);

  constructor(@Inject(EVENT_BUS) private readonly bus: ClientProxy) {}

  @MessagePattern(PATTERNS.ticketingPing)
  ping() {
    return { service: 'ticketing', status: 'ok' };
  }

  @EventPattern(EVENTS.orderConfirmed)
  async on(@Payload() event: DomainEvent) {
    this.logger.log(`received ${event.type} [${event.correlationId}]`);
    const next = createEvent(EVENTS.ticketIssued, 'ticketing', event.payload, event);
    await firstValueFrom(this.bus.emit(next.type, next));
  }
}
