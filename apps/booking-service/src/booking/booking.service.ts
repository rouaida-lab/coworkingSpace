import { Injectable, NotFoundException, BadRequestException, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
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
    @InjectModel(Booking.name)
    private readonly bookingModel: Model<BookingDocument>,
    @InjectModel(Room.name) private readonly roomModel: Model<RoomDocument>,
    private readonly jwtService: JwtService,
  ) {}

  async create(dto: CreateBookingDto, user: UserPayloadDto) {
    this.logger.log(`User ${user.userId} attempting to create booking for room ${dto.roomNumber}`);

    const { startTime, endTime, roomNumber } = dto;

    const roomExists = await this.roomModel.findOne({ roomNumber }).exec();
    if (!roomExists) {
      this.logger.warn(`Room ${roomNumber} does not exist — booking rejected`);
      throw new NotFoundException(`Room ${roomNumber} does not exist`);
    }

    if (user.userType === MembershipType.REGULAR) {
      const start = new Date(startTime);
      const end = new Date(endTime);

      const isWeekend = start.getDay() === 0 || start.getDay() === 6;
      const isOutOfHours = start.getHours() < 8 || end.getHours() > 18;

      if (isWeekend || isOutOfHours) {
        this.logger.warn(`Booking rejected for room ${roomNumber}: outside business hours for regular user ${user.userId}`);
        throw new BadRequestException('Regular members can book only during business hours.');
      }
    }

    const conflict = await this.bookingModel.findOne({
      roomNumber,
      status: BookingStatus.CONFIRMED,
      $or: [{ startTime: { $lt: endTime }, endTime: { $gt: startTime } }],
    }).exec();

    if (conflict) {
      this.logger.warn(`Booking conflict detected for room ${roomNumber} at ${startTime} - ${endTime}`);
      throw new BadRequestException('Room is already booked at this time.');
    }
    const booking = await this.bookingModel.create({
      ...dto,
      userId: user.userId,
      status: BookingStatus.PENDING,
    });
    this.logger.log(`Booking created with ID ${booking._id.toString()} and status PENDING for user ${user.userId}`);

    let token: string;
    try {
      token = this.jwtService.sign<JwtPayload>({ bookingId: booking._id.toString() }, { expiresIn: '1h' });
      this.logger.log(`Confirmation token generated for booking ID ${booking._id.toString()}`);
    } catch (err: unknown) {
      this.logger.error(`Error generating confirmation token for booking ID ${booking._id.toString()}`, err as Error);
      throw new BadRequestException('Error generating confirmation token.');
    }

    return {
      message: 'Booking created. Please confirm via the email link.',
      bookingId: booking._id.toString(),
      confirmationToken: token,
    };
  }

  async confirmBooking(token: string) {
    this.logger.log('Attempting to confirm booking via token');

    let decoded: unknown;
    try {
      decoded = this.jwtService.verify(token);
    } catch {
      this.logger.warn('Invalid or expired confirmation token');
      throw new BadRequestException('Invalid or expired confirmation token.');
    }

    if (
      typeof decoded !== 'object' ||
      decoded === null ||
      !('bookingId' in decoded) ||
      typeof (decoded as any).bookingId !== 'string'
    ) {
      this.logger.warn('Invalid token payload');
      throw new BadRequestException('Invalid token payload.');
    }

    const payload: JwtPayload = decoded as JwtPayload;

    const booking = await this.bookingModel.findById(payload.bookingId).exec();
    if (!booking) {
      this.logger.warn(`Booking not found with ID ${payload.bookingId}`);
      throw new NotFoundException('Booking not found.');
    }

    booking.status = BookingStatus.CONFIRMED;
    await booking.save();
    this.logger.log(`Booking confirmed with ID ${booking._id.toString()}`);

    return {
      message: 'Booking confirmed successfully.',
      booking,
    };
  }

  async findOne(id: string) {
    this.logger.log(`Finding booking with ID ${id}`);
    const booking = await this.bookingModel.findById(id).exec();

    if (!booking) {
      this.logger.warn(`Booking not found with ID ${id}`);
      throw new NotFoundException('Booking not found.');
    }

    this.logger.log(`Booking retrieved with ID ${id}`);
    return booking;
  }
}
