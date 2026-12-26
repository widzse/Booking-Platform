import { Controller, Get } from '@nestjs/common';
import { NotificationsService } from './notifications.service';
import { MessagePattern } from '@nestjs/microservices';
import { PATTERNS } from '@passline/contracts';
@Controller()
export class NotificationsController {
  constructor(private readonly notificationsService: NotificationsService) {}

  @Get()
  getHello(): string {
    return this.notificationsService.getHello();
  }

  @MessagePattern(PATTERNS.notificationsPing)
  ping() {
    return { service: 'notifications', status: 'ok' };
  }
}
