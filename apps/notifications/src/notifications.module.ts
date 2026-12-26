import { Module } from '@nestjs/common';
import { NotificationsController } from './notifications.controller';
import { NotificationsService } from './notifications.service';
import { DatabaseModule } from '@passline/database';

@Module({
  imports: [DatabaseModule.forService('notifications')],
  controllers: [NotificationsController],
  providers: [NotificationsService],
})
export class NotificationsModule {}
