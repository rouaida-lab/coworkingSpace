import {
  Injectable,
  NotFoundException,
  BadRequestException,
  Logger,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { InjectQueue } from '@nestjs/bullmq';
import { Queue } from 'bullmq';
import { Booking, BookingDocument, BookingStatus } from './schemas/booking.schema';
import { CreateBookingDto } from './dto/create-booking.dto';
import { JwtService } from '@nestjs/jwt';
import { Room, RoomDocument } from 'src/room/schemas/room.schema';
import { UserPayloadDto } from 'src/user/dto/user-payload.dto';
import { MembershipType } from 'src/user/schemas/user.schema';

interface JwtPayload {
  bookingId: string;
}

@Injectable()
export class BookingService {
  private readonly logger = new Logger(BookingService.name);

  constructor(
    @InjectModel(Booking.name) private readonly bookingModel: Model<BookingDocument>,
    @InjectModel(Room.name) private readonly roomModel: Model<RoomDocument>,
    private readonly jwtService: JwtService,

    @InjectQueue('email') private readonly emailQueue: Queue,
  ) {}

  async create(dto: CreateBookingDto, user: UserPayloadDto) {
    this.logger.log(`User ${user.userId} creating booking for room ${dto.roomNumber} `);
    
    const { startTime, endTime, roomNumber, guests = [] } = dto;

    const room = await this.roomModel.findOne({ roomNumber }).exec();
    if (!room) throw new NotFoundException(`Room ${roomNumber} not found`);

    if (user.userType === MembershipType.REGULAR) {
      const start = new Date(startTime);
      const isWeekend = [0, 6].includes(start.getDay());
      const isOutOfHours = start.getHours() < 8 || new Date(endTime).getHours() > 18;
      if (isWeekend || isOutOfHours) {
        throw new BadRequestException('Regular members can only book Mon–Fri, 8 AM–6 PM');
      }
    }

    const conflict = await this.bookingModel.findOne({
      roomNumber,
      status: BookingStatus.CONFIRMED,
      $or: [{ startTime: { $lt: endTime }, endTime: { $gt: startTime } }],
    });
    if (conflict) throw new BadRequestException('Room already booked at this time');

    
    const booking = await this.bookingModel.create({
      ...dto,
      userId: user.userId,
      status: BookingStatus.PENDING,
    });


    const token = this.jwtService.sign(
      { bookingId: booking._id.toString() },
      { expiresIn: '1h' },
    );
const startTimes = new Date(dto.startTime).getTime();
  const endTimes = new Date(dto.endTime).getTime();
  const now = Date.now();

  const recipients = [user.email];
   
    await this.emailQueue.add('send', {
      to: [user.email, ...guests],
      subject: 'Please confirm your booking',
      template: 'confirmation',
      context: {
        name: 'Guest',
        bookingId: booking._id.toString(),
        roomNumber,
        startTime,
        endTime,
        guests,
      confirmationLink: `${process.env.API_URL}/booking/confirm?token=${token}`,
      },
    });

    this.logger.log(`Confirmation email queued for ${user.email}`);
// 2. Reminder: 5 minutes before START
  if (startTimes - now > 0) {
    const delayBeforeStart = startTimes - now - 5 * 60 * 1000; // 5 min before
    if (delayBeforeStart > 0) {
      await this.emailQueue.add('reminder', {
        to: recipients,
        subject: 'Your booking starts in 5 minutes!',
        template: 'reminder',
        context: {
          bookingId: booking._id.toString(),
          roomNumber: dto.roomNumber,
          startTime: dto.startTime,
          endTime: dto.endTime,
          type: 'start',
        },
      }, { delay: delayBeforeStart });
    }
  }

  if (endTimes - now > 0) {
    const delayBeforeEnd = endTimes - now - 5 * 60 * 1000; // 5 min before end
    if (delayBeforeEnd > 0) {
      await this.emailQueue.add('reminder', {
        to: recipients,
        subject: 'Your booking ends in 5 minutes',
        template: 'reminder',
        context: {
          bookingId: booking._id.toString(),
          roomNumber: dto.roomNumber,
          startTime: dto.startTime,
          endTime: dto.endTime,
          type: 'end',
        },
      }, { delay: delayBeforeEnd });
          this.logger.log(`Reminder email queued for end of booking to ${recipients.join(', ')} after ${delayBeforeEnd} ms`);

    }
  }
    return {
      message: 'Booking created! Check your email to confirm.',
      bookingId: booking._id.toString(),
      confirmationToken: token,
    };
  }

  async confirmBooking(token: string) {
    let payload: JwtPayload;
    try {
      payload = this.jwtService.verify<JwtPayload>(token);
    } catch {
      throw new BadRequestException('Invalid or expired token');
    }

    const booking = await this.bookingModel.findById(payload.bookingId);
    if (!booking) throw new NotFoundException('Booking not found');
    if (booking.status === BookingStatus.CONFIRMED) {
      return { message: 'Already confirmed', booking };
    }

    booking.status = BookingStatus.CONFIRMED;
    await booking.save();

   
    await this.emailQueue.add('send', {
      to: ['guest@example.com'],
      subject: 'Your booking is confirmed!',
      template: 'confirmation',
      context: {
        name: 'Guest',
        bookingId: booking._id.toString(),
        roomNumber: booking.roomNumber,
        startTime: booking.startTime,
        endTime: booking.endTime,
        confirmed: true,
      },
    });

    return { message: 'Booking confirmed!', booking };
  }

  async findOne(id: string) {
    const booking = await this.bookingModel.findById(id).lean();
    if (!booking) throw new NotFoundException('Not found');
    return booking;
  }
}