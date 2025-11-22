import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Room, RoomSchema } from './schemas/room.schema';
import { RoomsController } from './room.controller';
import { RoomService } from './room.service';

@Module({
    imports: [
    MongooseModule.forFeature([{ name: Room.name, schema: RoomSchema }]),
      
  ],
  controllers: [RoomsController],
  providers: [ RoomService,
    
  ],
  exports: [RoomService,MongooseModule],
})
export class RoomModule {}
