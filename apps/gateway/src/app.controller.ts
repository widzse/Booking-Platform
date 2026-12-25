import { Controller, GatewayTimeoutException, Get, Inject } from '@nestjs/common';
import { ClientProxy } from '@nestjs/microservices';
import { PATTERNS } from '@passline/contracts';
import { catchError, throwError, timeout, TimeoutError } from 'rxjs';
import { AppService } from './app.service';

@Controller('ping')
export class AppController {
  constructor(
    private readonly appService: AppService,
    @Inject('IDENTITY') private readonly identityClient: ClientProxy,
  ) {}


  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('identity')
  pingIdentity() {
    return this.identityClient.send(PATTERNS.identityPing, {}).pipe(
      timeout(3000),
      catchError((err) =>
        throwError(() =>
          err instanceof TimeoutError
            ? new GatewayTimeoutException('identity did not respond')
            : err,
        ),
      ),
    );
  }
}
