import { Controller, Get } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { ModuleRef } from '@nestjs/core';
import { firstValueFrom, timeout } from 'rxjs';
import { PATTERNS, SERVICES, ServiceName } from '@passline/contracts';

@Controller('ping')
export class AppController {
  constructor(private readonly moduleRef: ModuleRef) {}

  @Get()
  async pingAll() {
    const results = await Promise.all(SERVICES.map((s) => this.ping(s)));
    return Object.fromEntries(results);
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
