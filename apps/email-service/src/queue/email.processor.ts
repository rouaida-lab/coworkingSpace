import { Process, Processor } from '@nestjs/bull';
import { Job } from 'bull';
import { Logger } from '@nestjs/common';
import { EmailService } from '../email/email.service';

@Processor('email')
export class EmailProcessor {
  private readonly logger = new Logger(EmailProcessor.name);

  constructor(private readonly emailService: EmailService) {}

  // generic immediate send job
  @Process('send')
  async handleSend(job: Job<{ to: string | string[]; subject: string; template: string; context: any }>) {
    const { to, subject, template, context } = job.data;
    this.logger.log(`Processing 'send' job for ${JSON.stringify(to)}`);
    return this.emailService.sendMail(to, subject, template, context);
  }

  @Process('reminder')
async handleReminder(job: Job<{ to: string | string[]; subject: string; template: string; context: any }>) {
  const { to, subject, template, context } = job.data;

  this.logger.log(`Processing 'reminder' job for ${JSON.stringify(to)}`);

  try {
    await this.emailService.sendMail(to, subject, template, context);
    this.logger.log(`Reminder email successfully sent to ${JSON.stringify(to)}`);
  } catch (error) {
    this.logger.error(`Failed to send reminder email`, error.stack);
    throw error; 
  }
}
}
