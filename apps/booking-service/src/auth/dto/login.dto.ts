import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty } from 'class-validator';

export class LoginDto {
  @ApiProperty({ example: 'rouaida@example.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'rouaida123' })
  @IsNotEmpty()
  password: string;
}
