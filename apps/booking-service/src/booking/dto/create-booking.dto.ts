import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNumber, IsDateString, IsArray, IsDate } from 'class-validator';

export class CreateBookingDto {
  @ApiProperty({ description: 'The number of the room to book' })
  @IsNumber()
  roomNumber: number;

  @ApiProperty({ description: 'Booking start time in ISO 8601 format' })
  @IsDateString()
  startTime: Date;  

  @ApiProperty({ description: 'Booking end time in ISO 8601 format' })
  @IsDateString()
  endTime: Date;    

  @ApiProperty({ type: [String], description: 'List of guest emails or IDs' })
  @IsArray()
  @IsString({ each: true })
  guests: string[];
}
