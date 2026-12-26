import { Module } from '@nestjs/common';
import { IdentityController } from './identity.controller';
import { IdentityService } from './identity.service';
import { DatabaseModule } from '@passline/database';

@Module({
  imports: [DatabaseModule.forService('identity')],
  controllers: [IdentityController],
  providers: [IdentityService],
})
export class IdentityModule {}
