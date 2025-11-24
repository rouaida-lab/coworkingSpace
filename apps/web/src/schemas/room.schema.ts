/* eslint-disable @typescript-eslint/no-explicit-any */
// src/schemas/room.schema.ts
import { z } from 'zod';

export const RoomSchema = z.any().transform((raw: any) => ({
  roomNumber: Number(raw.roomNumber),
  capacity: Number(raw.capacity),
  title: raw.title || "Espace Premium",
  location: raw.location || "Paris Centre",
  price: Number(raw.price) || 899,
  img: raw.img || "/images/space1.jpg",
  isPremium: Boolean(raw.isPremium),
  description: raw.description || null,
  isActive: raw.isActive !== false,
}));

export type Room = z.infer<typeof RoomSchema>;