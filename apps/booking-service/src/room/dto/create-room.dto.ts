// apps/booking-service/src/rooms/dto/create-room.dto.ts

import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';

export class CreateRoomDto {
  @ApiProperty({ example: 1 })
  @IsNumber()
  @IsNotEmpty()
  roomNumber: number;

  @ApiProperty({ example: 10 })
  @IsNumber()
  @IsNotEmpty()
  capacity: number;

  @ApiProperty({ example: 'Executive Suite - Premium' })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({ example: 'Paris Downtown' })
  @IsString()
  @IsNotEmpty()
  location: string;

  @ApiProperty({ example: 1299 })
  @IsNumber()
  @IsNotEmpty()
  price: number;

  @ApiProperty({ example: true })
  @IsBoolean()
  @IsNotEmpty()
  isPremium: boolean;

  @ApiProperty({ example: '/images/room-1.jpg' })
  @IsString()
  @IsNotEmpty()
  img: string;

  @ApiProperty({ example: 'Large premium room with view', required: false })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({ example: true, required: false })
  @IsBoolean()
  @IsOptional()
  isActive?: boolean = true;
}