import { ApiProperty } from '@nestjs/swagger';

export class ConfirmBookingDto {
  @ApiProperty()
  token: string;
}
