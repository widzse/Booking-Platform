import {
  Column,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
  type Relation,
} from 'typeorm';
import * as EventEntity from './event.entity';

@Entity('ticket_categories')
export class TicketCategory {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @ManyToOne(() => EventEntity.Event, (event) => event.ticketCategories, {
    nullable: false,
    onDelete: 'CASCADE',
  })
  event!: Relation<EventEntity.Event>;

  @Column({ type: 'varchar', length: 100 })
  name!: string;

  // Price in cents, to avoid decimal rounding problems. One currency only.
  @Column({ name: 'price_cents', type: 'int' })
  priceCents!: number;

  @Column({ name: 'total_quantity', type: 'int' })
  totalQuantity!: number;
}