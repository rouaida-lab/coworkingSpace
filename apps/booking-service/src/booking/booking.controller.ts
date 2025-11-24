import { Body, Controller, Get, Param, Patch, Post, Request, UseGuards } from '@nestjs/common';
import { BookingService } from './booking.service';
import { CreateBookingDto } from './dto/create-booking.dto';
import { ConfirmBookingDto } from './dto/confirm-booking.dto';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { JwtAuthGuard } from 'src/auth/guards/auth.guard';
import { UserPayloadDto } from 'src/user/dto/user-payload.dto';

@ApiTags('Bookings')
@Controller('bookings')
export class BookingController {
  constructor(private readonly bookingService: BookingService) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiOperation({ summary: 'Create a new booking' })
  @ApiResponse({ status: 201, description: 'Booking created successfully' })
  create(@Body() dto: CreateBookingDto, @Request() req) {
  const user = req.user as unknown as UserPayloadDto; 
    return this.bookingService.create(dto, user);  
  }

 
@Patch('confirm')
@ApiOperation({ summary: 'Confirm a booking via email link' })
@ApiResponse({ status: 200, description: 'Booking confirmed' })
@ApiResponse({ status: 400, description: 'Invalid or expired token' })
async confirm(@Body() dto: ConfirmBookingDto) {
  return this.bookingService.confirmBooking(dto.token);
}
  @Get(':id')
  @ApiOperation({ summary: 'Get booking by ID' })
  @ApiResponse({ status: 200 })
  findOne(@Param('id') id: string) {
    return this.bookingService.findOne(id);
  }
}
