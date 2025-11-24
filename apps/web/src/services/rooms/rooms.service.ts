import axios from '@/lib/axios';
import { Room, RoomSchema } from '@/schemas/room.schema';
import { z } from 'zod';


export const roomService = {
  async getByRoomNumber(roomNumber: number | string): Promise<Room> {
    const res = await axios.get(`/rooms/${roomNumber}`);
    return RoomSchema.parse(res.data); 
  },

  async getAll(): Promise<Room[]> {
    const res = await axios.get('/rooms');

    return z.array(RoomSchema).parse(res.data);
  },
};