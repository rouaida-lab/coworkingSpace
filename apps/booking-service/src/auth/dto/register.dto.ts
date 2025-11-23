import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsEnum, IsNotEmpty, MinLength } from 'class-validator';
import { MembershipType } from 'src/user/schemas/user.schema';

export class RegisterDto {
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
