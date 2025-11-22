import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export enum BookingStatus {
  PENDING = 'pending',
  CONFIRMED = 'confirmed',
  CANCELLED = 'cancelled',
}

export type BookingDocument = Booking & Document;

@Schema({ timestamps: true })
export class Booking {
  @Prop({ required: true })
  roomNumber: number;

  @Prop({ required: true })
  userId: string; 
  
  @Prop({ required: true })
  startTime: Date;

  @Prop({ required: true })
  endTime: Date;

  @Prop({ type: [String], default: [] })
  guests: string[]; // list of guest emails or ids

  @Prop({ enum: BookingStatus, default: BookingStatus.PENDING })
  status: BookingStatus;

  @Prop({ default: false })
  emailConfirmed: boolean; // true after clicking confirmation link
}

export const BookingSchema = SchemaFactory.createForClass(Booking);

BookingSchema.index(
  { roomNumber: 1, startTime: 1, endTime: 1 },
  { unique: false },
);
