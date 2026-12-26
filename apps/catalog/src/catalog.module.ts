import { Module } from '@nestjs/common';
import { CatalogController } from './catalog.controller';
import { CatalogService } from './catalog.service';
import { DatabaseModule } from '@passline/database';

@Module({
  imports: [DatabaseModule.forService('catalog')],
  controllers: [CatalogController],
  providers: [CatalogService],
})
export class CatalogModule {}
