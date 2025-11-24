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
import { format } from 'date-fns';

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
  this.logger.log(`User ${user.userId} creating booking for room ${dto.roomNumber}`);

  const { startTime, endTime, roomNumber, guests = [] } = dto;

  // 1. Room exists?
  const room = await this.roomModel.findOne({ roomNumber }).exec();
  if (!room) throw new NotFoundException(`Room ${roomNumber} not found`);

  // 2. Regular member restrictions
  if (user.userType === MembershipType.REGULAR) {
    const start = new Date(startTime);
    const end = new Date(endTime);
    const isWeekend = [0, 6].includes(start.getDay());
    const isOutOfHours = start.getHours() < 8 || end.getHours() > 18;

    if (isWeekend || isOutOfHours) {
      throw new BadRequestException('Regular members can only book Mon–Fri, 8 AM–6 PM');
    }
  }

  // 3. No conflict with CONFIRMED bookings
  const conflict = await this.bookingModel.findOne({
    roomNumber,
    status: BookingStatus.CONFIRMED,
    $or: [{ startTime: { $lt: endTime }, endTime: { $gt: startTime } }],
  });

  if (conflict) {
    throw new BadRequestException('This time slot is already booked');
  }

  // 4. Create PENDING booking
  const booking = await this.bookingModel.create({
    ...dto,
   userId: user.userId,
    status: BookingStatus.PENDING,
  });

  // 5. Generate token
  const token = this.jwtService.sign(
    { bookingId: booking._id.toString() },
    { expiresIn: '1h' }
  );
  // 6. ONLY send confirmation email (no reminders yet!)
  await this.emailQueue.add('send', {
    to: [user.email],
    subject: 'Please confirm your booking',
    template: 'confirmation',
    context: {
      bookingId: booking._id.toString(),
      roomNumber,
      startTime: new Date(startTime).toLocaleString(),
      endTime: new Date(endTime).toLocaleString(),
      guests,
      confirmationLink: `${process.env.FRONTEND_URL}/bookings/confirm?token=${token}`,
    },
  });

  return {
    message: 'Booking created! Please check your email to confirm.',
    bookingId: booking._id.toString(),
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

  // Vérifier qu’aucune autre réservation confirmée n’a pris la place
  const conflict = await this.bookingModel.findOne({
    roomNumber: booking.roomNumber,
    status: BookingStatus.CONFIRMED,
    _id: { $ne: booking._id },
    $or: [{ startTime: { $lt: booking.endTime }, endTime: { $gt: booking.startTime } }],
  });

  if (conflict) {
    booking.status = BookingStatus.CANCELLED;
    await booking.save();
    throw new BadRequestException('This time slot was taken by someone else.');
  }
const startTimeMs = new Date(booking.startTime).getTime();
const endTimeMs = new Date(booking.endTime).getTime();
  const formattedStart = format(new Date(startTimeMs), "PPPp");
  const formattedEnd = format(new Date(endTimeMs), "PPPp");
  // CONFIRMÉ → on passe en CONFIRMED
  booking.status = BookingStatus.CONFIRMED;
  await booking.save();
await this.emailQueue.add('send', { to: [booking.guests],
   subject: 'Your invited to the booking', template: 'invitation', 
   context: { roomNumber: booking.roomNumber, startTime: formattedStart, endTime: formattedEnd, bookingId: booking._id.toString(), }, });
 const now = Date.now(); // shorter and safer


// === 1. Reminder: 5 minutes BEFORE START ===
if (startTimeMs > now) {
  const delayUntilStartReminder = startTimeMs - now - 5 * 60 * 1000; // ms until 5 min before start

  if (delayUntilStartReminder > 0) {
    this.logger.log(`Scheduling START reminder in ${Math.round(delayUntilStartReminder / 1000)} seconds`);
    await this.emailQueue.add('reminder', {
      to: booking.guests,
      subject: 'Your booking starts in 5 minutes!',
      template: 'reminder',
        context: {
      type: 'start',
      year: new Date().getFullYear(),
      bookingId: booking._id.toString(),
      roomNumber: booking.roomNumber,
      startTime: formattedStart,
      endTime: formattedEnd,
      text: 'Your booking will start in 5 minutes. Please make your way to the room.',
    },
    }, { delay: delayUntilStartReminder });
  }
}

// === 2. Reminder: 5 minutes BEFORE END ===
if (endTimeMs > now) {
  const delayUntilEndReminder = endTimeMs - now - 5 * 60 * 1000;

  if (delayUntilEndReminder > 0) {
    this.logger.log(`Scheduling END reminder in ${Math.round(delayUntilEndReminder / 60000)} minutes`);
    await this.emailQueue.add('reminder', {
      to: booking.guests,
      subject: 'Your booking ends in 5 minutes',
      template: 'reminder',
    context: {
      type: 'end',
      year: new Date().getFullYear(),
      bookingId: booking._id.toString(),
      roomNumber: booking.roomNumber,
      startTime: formattedStart,
      endTime: formattedEnd,
      text: 'Your booking will end in 5 minutes. Please wrap up.',
    },
    }, { delay: delayUntilEndReminder });
  } else {
    this.logger.log('End reminder not scheduled: booking ends too soon or already passed');
  }
}

  this.logger.log(`Booking ${booking._id.toString()} confirmed and reminders scheduled`);

  return {
    message: 'Booking confirmed successfully!',
    booking,
  };
}

async findOne(id: string) {
    const booking = await this.bookingModel.findById(id).lean();
    if (!booking) throw new NotFoundException('Not found');
    return booking;
  }
}