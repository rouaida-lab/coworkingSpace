export type UUID = string;

export interface Guest {
  email: string;
  name?: string;
}

export interface CreateBooking {
  roomId: UUID;
  startTime: string;
  endTime: string;
  guests?: Guest[];
}
