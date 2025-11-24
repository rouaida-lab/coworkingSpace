// apps/booking-service/src/rooms/schemas/room.schema.ts

import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type RoomDocument = Room & Document;

@Schema({ timestamps: true })
export class Room {
  @Prop({ required: true, unique: true })
  roomNumber: number;

  @Prop({ required: true })
  capacity: number;

  @Prop({ required: true })
  title: string;                    // AJOUTÉ

  @Prop({ required: true })
  location: string;                 // AJOUTÉ (ex: "Paris Downtown", "Lyon Centre")

  @Prop({ required: true })
  price: number;                    // AJOUTÉ (ex: 899)

  @Prop({ required: true, default: false })
  isPremium: boolean;               // AJOUTÉ

  @Prop({ required: true })
  img: string;                      // AJOUTÉ (ex: "/images/room-1.jpg")

  @Prop({ default: true })
  isActive: boolean;

  @Prop({ required: false })
  description?: string;
}

export const RoomSchema = SchemaFactory.createForClass(Room);