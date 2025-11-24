
import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Booking, BookingSchema } from './schemas/booking.schema';
import { BookingService } from './booking.service';
import { BookingController } from './booking.controller';
import { JwtModule } from '@nestjs/jwt';
import { RoomModule } from 'src/room/room.module';
import { AuthModule } from 'src/auth/auth.module';

import { BullModule } from '@nestjs/bullmq';
import { User, UserSchema } from 'src/user/schemas/user.schema';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Booking.name, schema: BookingSchema }, { name: User.name, schema: UserSchema }, ]),
    AuthModule,
    RoomModule,

    BullModule.registerQueue({
      name: 'email', 
    }),

 JwtModule.register({
      secret: process.env.JWT_SECRET || 'BOOKINGROOMSNEXAMINDS',
      signOptions: { expiresIn: '1h' },
    }),


  ],
  controllers: [BookingController],
  providers: [BookingService],
  exports: [BookingService],
})
export class BookingModule {}