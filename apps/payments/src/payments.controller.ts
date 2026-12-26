import { Controller, Inject } from '@nestjs/common';
import { ClientProxy, MessagePattern, Payload } from '@nestjs/microservices';
import { EVENTS, PATTERNS, TEST_PAY } from '@passline/contracts';
import { createEvent, EVENT_BUS } from '@passline/messaging';
import { firstValueFrom } from 'rxjs';

@Controller()
export class PaymentsController {
  constructor(@Inject(EVENT_BUS) private readonly bus: ClientProxy) {}

  @MessagePattern(PATTERNS.paymentsPing)
  ping() {
    return { service: 'payments', status: 'ok' };
  }

  @MessagePattern(TEST_PAY)
  async testPay(@Payload() { orderId }: { orderId: string }) {
    const event = createEvent(EVENTS.paymentSucceeded, 'payments', { orderId });
    await firstValueFrom(this.bus.emit(event.type, event));
    return { orderId, correlationId: event.correlationId };
  }
}
