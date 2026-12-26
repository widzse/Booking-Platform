import { DynamicModule, Logger, Module, OnModuleInit } from '@nestjs/common';
import { InjectDataSource, TypeOrmModule } from '@nestjs/typeorm';
import { existsSync } from 'node:fs';
import { DataSource } from 'typeorm';

@Module({})
export class DatabaseModule implements OnModuleInit {
  private readonly logger = new Logger(DatabaseModule.name);

  constructor(@InjectDataSource() private readonly dataSource: DataSource) {}

  static forService(service: string): DynamicModule {
    if (existsSync('.env')) process.loadEnvFile('.env');

    const key = `${service.toUpperCase()}_DATABASE_URL`;
    const url = process.env[key];
    if (!url) throw new Error(`Missing environment variable ${key}`);

    return {
      module: DatabaseModule,
      imports: [
        TypeOrmModule.forRoot({
          type: 'postgres',
          url,
          autoLoadEntities: true,
          synchronize: false,
        }),
      ],
    };
  }

  async onModuleInit() {
    const [row] = await this.dataSource.query(
      'SELECT current_database() AS db, current_user AS usr',
    );
    this.logger.log(`connected to database "${row.db}" as "${row.usr}"`);
  }
}