import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, MinLength, IsEnum } from 'class-validator';
import { MembershipType } from '../schemas/user.schema';

export class CreateUserDto {
  @ApiProperty({ example: 'Rouaida Ben Rabeh' })
  @IsNotEmpty()
  name: string;

  @ApiProperty({ example: 'rouaida@example.com' })
  @IsEmail()
  email: string;

  @ApiProperty({ example: 'rouaida123' })
  @MinLength(6)
  password: string;

  @ApiProperty({ example: MembershipType.REGULAR, enum: MembershipType })
  @IsEnum(MembershipType)
  membershipType: MembershipType;
}
