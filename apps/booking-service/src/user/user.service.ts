import { Injectable, NotFoundException, BadRequestException, Logger } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import * as bcrypt from 'bcrypt';
import { User, UserDocument } from './schemas/user.schema';
import { CreateUserDto } from './dto/create-user.dto';

@Injectable()
export class UserService {
  private readonly logger = new Logger(UserService.name);

  constructor(
    @InjectModel(User.name) private readonly userModel: Model<UserDocument>,
  ) {}

  async create(dto: CreateUserDto) {
    this.logger.log(`Creating user with email: ${dto.email}`);
    
    const existing = await this.userModel.findOne({ email: dto.email }).exec();
    if (existing) {
      this.logger.warn(`User with email ${dto.email} already exists`);
      throw new BadRequestException('Email already registered');
    }

    const user = await this.userModel.create(dto);
    this.logger.log(`User created with ID: ${user._id.toString()}`);
    
    const { password, ...result } = user.toObject();
    return result;
  }

  async findOneById(id: string) {
    this.logger.log(`Finding user with ID: ${id}`);
    const user = await this.userModel.findById(id).select('+password').exec();
    if (!user) {
      this.logger.warn(`User not found with ID: ${id}`);
      throw new NotFoundException('User not found');
    }
    return user;
  }

  async findOneByEmail(email: string) {
    this.logger.log(`Finding user with email: ${email}`);
    const user = await this.userModel.findOne({ email }).select('+password').exec();
    if (!user) {
      this.logger.warn(`User not found with email: ${email}`);
      throw new NotFoundException('User not found');
    }
    return user;
  }

  async findAll() {
    this.logger.log(`Fetching all users`);
    return this.userModel.find().select('-password').exec(); 
  }

  async updateStatus(id: string, status: 'active' | 'inactive') {
    const user = await this.findOneById(id);
    user.isActive = status === 'active';
    await user.save();
    this.logger.log(`User ID ${id} status updated to ${status}`);
    return user;
  }

 
}
