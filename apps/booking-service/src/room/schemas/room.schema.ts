import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type RoomDocument = Room & Document;

@Schema({ timestamps: true })
export class Room {
  @Prop({ required: true, unique: true })
  roomNumber: number;

  @Prop({ required: true })
  capacity: number;

  @Prop({ default: true })
  isActive: boolean;

  @Prop({ required: false })
  description?: string;
}

export const RoomSchema = SchemaFactory.createForClass(Room);
