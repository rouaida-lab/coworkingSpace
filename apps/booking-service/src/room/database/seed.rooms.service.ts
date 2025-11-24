import { Injectable, Logger } from '@nestjs/common';
import { CreateRoomDto } from 'src/room/dto/create-room.dto';
import { RoomService } from 'src/room/room.service';

@Injectable()
export class SeedService {
  private readonly logger = new Logger(SeedService.name);

  constructor(private readonly roomService: RoomService) {}

  async seedRooms() {
    const existingRooms = await this.roomService.findAll();
    if (existingRooms.length > 0) {
      this.logger.log('Rooms already seeded. Skipping...');
      return;
    }

 const imagePaths = [
  '/images/space1.jpg',
  '/images/space2.jpg',
  '/images/space3.jpg',
  '/images/space4.jpg',
];

const rooms: CreateRoomDto[] = [
  // Large rooms
  { roomNumber: 1, capacity: 12, title: 'Large Premium Room 1', location: 'Paris Downtown', price: 500, isPremium: true, img: imagePaths[0] },
  { roomNumber: 2, capacity: 15, title: 'Large Premium Room 2', location: 'Paris Downtown', price: 550, isPremium: true, img: imagePaths[1] },

  // Medium rooms
  { roomNumber: 3, capacity: 6, title: 'Medium Room 1', location: 'Paris Downtown', price: 250, isPremium: false, img: imagePaths[2] },
  { roomNumber: 4, capacity: 7, title: 'Medium Premium Room 2', location: 'Paris Downtown', price: 300, isPremium: true, img: imagePaths[3] },
  { roomNumber: 5, capacity: 8, title: 'Medium Room 3', location: 'Paris Downtown', price: 270, isPremium: false, img: imagePaths[0] }, // repeat
  { roomNumber: 6, capacity: 6, title: 'Medium Room 4', location: 'Paris Downtown', price: 260, isPremium: false, img: imagePaths[1] },
  { roomNumber: 7, capacity: 5, title: 'Medium Premium Room 5', location: 'Paris Downtown', price: 310, isPremium: true, img: imagePaths[2] },

  // Small rooms
  { roomNumber: 8, capacity: 2, title: 'Small Room 1', location: 'Paris Downtown', price: 150, isPremium: false, img: imagePaths[3] },
  { roomNumber: 9, capacity: 3, title: 'Small Room 2', location: 'Paris Downtown', price: 160, isPremium: false, img: imagePaths[0] },
  { roomNumber: 10, capacity: 2, title: 'Small Room 3', location: 'Paris Downtown', price: 140, isPremium: false, img: imagePaths[1] },
];


    for (const room of rooms) {
      await this.roomService.create(room);
      this.logger.log(`Seeded room ${room.roomNumber} - ${room.title}`);
    }

    this.logger.log('All rooms seeded successfully!');
  }
}
