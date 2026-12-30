import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DatabaseModule } from '@passline/database';
import { CatalogController } from './catalog.controller';
import { CatalogService } from './catalog.service';
import { Event } from './entities/event.entity';
import { TicketCategory } from './entities/ticket-category.entity';
import { Venue } from './entities/venue.entity';

@Module({
  imports: [
    DatabaseModule.forService('catalog'),
    TypeOrmModule.forFeature([Venue, Event, TicketCategory]),
  ],
  controllers: [CatalogController],
  providers: [CatalogService],
})
export class CatalogModule {}