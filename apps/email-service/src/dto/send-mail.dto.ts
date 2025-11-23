// apps/email-service/src/email/dto/send-mail.dto.ts

import { ApiProperty } from '@nestjs/swagger';
import {
  IsEmail,
  IsNotEmpty,
  IsObject,
  IsString,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';

// Optional: strict template names (highly recommended)
export enum EmailTemplate {
  CONFIRMATION = 'confirmation',
  REMINDER = 'reminder',

}

export class SendMailDto {
  @ApiProperty({
    description: 'Recipient email address',
    example: 'user@example.com',
  })
  @IsEmail()
  @IsNotEmpty()
  to: string;

  @ApiProperty({
    description: 'Email subject',
    example: 'Welcome to Coworking Space!',
  })
  @IsString()
  @IsNotEmpty()
  subject: string;

  @ApiProperty({
    description: 'Template filename without .hbs extension',
    example: 'welcome',
    enum: EmailTemplate,
  })
  @IsString()
  @IsNotEmpty()
  // @IsEnum(EmailTemplate) // ← uncomment if you want strict validation
  template: string;

  // THIS IS THE FIX: tell Swagger it's a free-form object
  @ApiProperty({
    description: 'Dynamic data to inject into Handlebars template',
    example: {
      name: 'Rouaida',
      link: 'https://app.com/verify?token=abc123',
      bookingDate: '2025-11-25',
    },
    type: 'object',
    additionalProperties: true,
  })
  @IsObject()
  @IsNotEmpty()
  @ValidateNested()
  @Type(() => Object)
  context: Record<string, any>;
}