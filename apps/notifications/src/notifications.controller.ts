import { Controller, Logger } from '@nestjs/common';
import { EventPattern, MessagePattern, Payload } from '@nestjs/microservices';
import { EVENTS, PATTERNS } from '@passline/contracts';
import type { DomainEvent } from '@passline/messaging';
@Controller()
export class NotificationsController {
 private readonly logger = new Logger(NotificationsController.name);

  @MessagePattern(PATTERNS.notificationsPing)
  ping() {
    return { service: 'notifications', status: 'ok' };
  }

  @EventPattern(EVENTS.ticketIssued)
  onTicketIssued(@Payload() event: DomainEvent) {
    this.logger.log(`received ${event.type} [${event.correlationId}]`);
  }
}
