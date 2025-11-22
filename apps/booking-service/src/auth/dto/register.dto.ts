import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, MinLength } from 'class-validator';

export class RegisterDto {
  @ApiProperty({ example: 'Rouaida Ben Rabeh' })
  @IsNotEmpty()
  name: string;

  @ApiProperty({ example: 'rouaida@example.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'rouaida123' })
  @IsNotEmpty()
  @MinLength(6)
  password: string;
}
