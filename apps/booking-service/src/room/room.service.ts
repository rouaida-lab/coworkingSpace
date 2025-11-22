import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Room, RoomDocument } from './schemas/room.schema';
import { CreateRoomDto } from './dto/create-room.dto';
import { UpdateRoomDto } from './dto/update-room.dto';

@Injectable()
export class RoomService {
  private readonly logger = new Logger(RoomService.name);

  constructor(
    @InjectModel(Room.name)
    private readonly roomModel: Model<RoomDocument>,
  ) {}

  async create(dto: CreateRoomDto) {
    this.logger.log(`Creating room ${dto.roomNumber}`);

    const room = await this.roomModel.create(dto);

    this.logger.log(`Room ${room.roomNumber} created`);
    return room;
  }

  async findAll() {
    this.logger.log('Fetching all rooms');
    return this.roomModel.find().exec();
  }

  async findOne(roomNumber: number) {
    this.logger.log(`Fetching room ${roomNumber}`);

    const room = await this.roomModel.findOne({ roomNumber }).exec();

    if (!room) {
      this.logger.warn(`Room ${roomNumber} not found`);
      throw new NotFoundException(`Room ${roomNumber} not found`);
    }

    return room;
  }

  async update(roomNumber: number, dto: UpdateRoomDto) {
    this.logger.log(`Updating room ${roomNumber}`);

    const room = await this.roomModel.findOneAndUpdate(
      { roomNumber },
      dto,
      { new: true },
    );

    if (!room) {
      this.logger.warn(`Room ${roomNumber} not found for update`);
      throw new NotFoundException(`Room ${roomNumber} not found`);
    }

    this.logger.log(`Room ${roomNumber} updated successfully`);
    return room;
  }

  async delete(roomNumber: number) {
    this.logger.log(`Deleting room ${roomNumber}`);

    const deleted = await this.roomModel.findOneAndDelete({ roomNumber });

    if (!deleted) {
      this.logger.warn(`Room ${roomNumber} not found for deletion`);
      throw new NotFoundException(`Room ${roomNumber} not found`);
    }

    this.logger.log(`Room ${roomNumber} deleted`);
    return deleted;
  }
}
