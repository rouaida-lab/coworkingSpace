// apps/email-service/src/email/email.service.ts

import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as nodemailer from 'nodemailer';
import * as fs from 'node:fs';
import * as path from 'node:path';
import Handlebars from 'handlebars';

@Injectable()
export class EmailService {
  private readonly logger = new Logger(EmailService.name);

  constructor(private readonly config: ConfigService) {
     Handlebars.registerHelper('eq', function(a: any, b: any) {
      return a === b;
    });
  }

  private createTransporter() {
    const mail = this.config.get('mail');

    return nodemailer.createTransport({
      host: mail.host,
      port: mail.port,
      secure: mail.port === 465,
      auth: {
        user: mail.user,
        pass: mail.pass,
      },
      pool: true,
      maxConnections: 1,
      tls: {
        rejectUnauthorized: false,
      },
    });
  }

  private compileTemplate(templateName: string, context: any): string {
    if (!templateName) throw new Error('Template name is required');

    const cleanName = templateName.replace('.hbs', '').trim();
    if (!cleanName) throw new Error('Template name cannot be empty');

    const templatePath = path.join(__dirname, '..', 'templates', `${cleanName}.hbs`);

    if (!fs.existsSync(templatePath)) {
      this.logger.error(`Template not found: ${templatePath}`);
      throw new Error(`Email template "${cleanName}.hbs" not found`);
    }

    this.logger.log(`Template loaded: ${templatePath}`);
    const source = fs.readFileSync(templatePath, 'utf8');
    const template = Handlebars.compile(source);
    return template(context);
  }

  async sendMail(to: string | string[], subject: string, templateName: string, context: any) {
    const from = this.config.get('mail.from') || '"Coworking Space" <no-reply@coworking.com>';
    const html = this.compileTemplate(templateName, context);

    const transporter = this.createTransporter();

    const mailOptions = {
      from,
      to: Array.isArray(to) ? to.join(', ') : to,
      subject,
      html,
    };

    try {
      const info = await transporter.sendMail(mailOptions);
      this.logger.log(
        `Email sent successfully to ${Array.isArray(to) ? to.join(', ') : to} — messageId=${info.messageId}`,
      );
      return info;
    } catch (error) {
      this.logger.error(`Failed to send email to ${to}`, error.stack);
      throw error; 
    }
  }
}