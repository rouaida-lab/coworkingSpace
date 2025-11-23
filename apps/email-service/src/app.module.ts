import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';

import { EmailModule } from './email/email.module';
import { QueueModule } from './queue/queue.module';
import { BullModule } from '@nestjs/bull';
import mailConfig from 'config/mail.config';
import queueConfig from 'config/queue.config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [mailConfig, queueConfig],
    }),
    // Bull global config
    BullModule.forRootAsync({
      imports: [],
      inject: [ConfigService],
      useFactory: (cfg: ConfigService) => ({
        redis: {
          host: cfg.get('redis.host'),
          port: cfg.get('redis.port'),
        },
      }),
    }),
    EmailModule,
    QueueModule,
  ],
})
export class AppModule {}
