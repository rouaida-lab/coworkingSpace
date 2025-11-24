import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Room, RoomSchema } from './schemas/room.schema';
import { RoomsController } from './room.controller';
import { RoomService } from './room.service';
import { SeedService } from './database/seed.rooms.service';

@Module({
    imports: [
    MongooseModule.forFeature([{ name: Room.name, schema: RoomSchema }]),
      
  ],
  controllers: [RoomsController],
  providers: [ RoomService,SeedService
    
  ],
  exports: [RoomService,MongooseModule,SeedService],
})
export class RoomModule {}
