import { Controller, Get, Post } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { ModuleRef } from '@nestjs/core';
import { firstValueFrom, timeout } from 'rxjs';
import { randomUUID } from 'node:crypto';
import { PATTERNS, SERVICES, ServiceName, TEST_PAY } from '@passline/contracts';

@Controller('ping')
export class AppController {
  constructor(private readonly moduleRef: ModuleRef) {}

  @Get()
  async pingAll() {
    const results = await Promise.all(SERVICES.map((s) => this.ping(s)));
    return Object.fromEntries(results);
  }

  @Post('flow')
  startFlow() {
    return this.moduleRef
      .get<ClientProxy>('payments', { strict: false })
      .send(TEST_PAY, { orderId: randomUUID() })
      .pipe(timeout(3000));
  }

  private async ping(service: ServiceName) {
    const client = this.moduleRef.get<ClientProxy>(service, { strict: false });
    try {
      await firstValueFrom(
        client.send(PATTERNS[`${service}Ping`], {}).pipe(timeout(3000)),
      );
      return [service, 'ok'] as const;
    } catch {
      return [service, 'down'] as const;
    }
  }
}
