import { Module } from '@nestjs/common';
import { BullModule } from '@nestjs/bull';
import { EmailProcessor } from './email.processor';
import { EmailModule } from 'src/email/email.module';

@Module({
  imports: [
    BullModule.registerQueue({
      name: 'email',
    }),
    EmailModule,
  ],
  providers: [EmailProcessor],
  exports: [],
})
export class QueueModule {}
