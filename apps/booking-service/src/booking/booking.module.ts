import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Booking, BookingSchema } from './schemas/booking.schema';
import { BookingService } from './booking.service';
import { BookingController } from './booking.controller';
import { JwtModule } from '@nestjs/jwt';
import { RoomModule } from 'src/room/room.module';
import { AuthModule } from 'src/auth/auth.module';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Booking.name, schema: BookingSchema }]),
    AuthModule,
    RoomModule,
          JwtModule.register({
      secret: process.env.JWT_CONFIRM_SECRET || 'default_secret',
      signOptions: { expiresIn: '1h' },
      
    }),
  ],
  controllers: [BookingController],
  providers: [BookingService,
    
  ],
  exports: [BookingService],
})
export class BookingModule {}
