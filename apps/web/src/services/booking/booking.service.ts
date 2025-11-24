import axios from '@/lib/axios';
import { CreateBookingInput } from '@/schemas/booking.schema';

export const bookingService = {
  async create(roomNumber: number, data: CreateBookingInput) {
    const response = await axios.post('/bookings', {
      roomNumber,
      ...data,
    });

    return response.data;
  },
  async confirm(token: string) {
    const response = await axios.patch('/bookings/confirm', { token });
    return response.data;
  },
};