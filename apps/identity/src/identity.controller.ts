import { Controller, Get } from '@nestjs/common';
import { IdentityService } from './identity.service';
import { MessagePattern } from '@nestjs/microservices';
import { PATTERNS } from '@passline/contracts';

@Controller()
export class IdentityController {
  constructor(private readonly identityService: IdentityService) {}

  @Get()
  getHello(): string {
    return this.identityService.getHello();
  }

  @MessagePattern(PATTERNS.identityPing)
  ping() {
    return { service: 'identity', status: 'ok' };
  }
}
