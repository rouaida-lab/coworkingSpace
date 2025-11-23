import { Body, Controller, Post } from '@nestjs/common';
import { EmailService } from './email.service';
import { ApiTags } from '@nestjs/swagger';
import { SendMailDto } from 'src/dto/send-mail.dto';



@ApiTags('email')
@Controller('email')
export class EmailController {
  constructor(private readonly emailService: EmailService) {}

  @Post('send')
  async send(@Body() body: SendMailDto) {
    return this.emailService.sendMail(body.to, body.subject, body.template, body.context);
  }
}
