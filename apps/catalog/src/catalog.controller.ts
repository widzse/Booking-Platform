import { Controller, Get } from '@nestjs/common';
import { CatalogService } from './catalog.service';
import { MessagePattern } from '@nestjs/microservices';
import { PATTERNS } from '@passline/contracts';

@Controller()
export class CatalogController {
  constructor(private readonly catalogService: CatalogService) {}

  @Get()
  getHello(): string {
    return this.catalogService.getHello();
  }

  @MessagePattern(PATTERNS.catalogPing)
  ping() {
    return { service: 'catalog', status: 'ok' };
  } 
}
