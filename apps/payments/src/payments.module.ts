import { Module } from '@nestjs/common';
import {EventBusModule} from "@passline/messaging";
import { PaymentsController } from './payments.controller';
import { PaymentsService } from './payments.service';
import { DatabaseModule } from '@passline/database';

@Module({
  imports: [EventBusModule, DatabaseModule.forService('payments')],
  controllers: [PaymentsController],
  providers: [PaymentsService],
})
export class PaymentsModule {}
