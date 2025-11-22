import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
} from '@nestjs/common';
import { RoomService } from './room.service';
import { CreateRoomDto } from './dto/create-room.dto';
import { UpdateRoomDto } from './dto/update-room.dto';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';

@ApiTags('Rooms')
@Controller('rooms')
export class RoomsController {
  constructor(private readonly roomsService: RoomService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new room' })
  @ApiResponse({ status: 201, description: 'Room created' })
  create(@Body() dto: CreateRoomDto) {
    return this.roomsService.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all rooms' })
  findAll() {
    return this.roomsService.findAll();
  }

  @Get(':roomNumber')
  @ApiOperation({ summary: 'Get room by room number' })
  @ApiResponse({ status: 200 })
  findOne(@Param('roomNumber') roomNumber: string) {
    return this.roomsService.findOne(+roomNumber);
  }

  @Patch(':roomNumber')
  @ApiOperation({ summary: 'Update a room' })
  update(
    @Param('roomNumber') roomNumber: string,
    @Body() dto: UpdateRoomDto,
  ) {
    return this.roomsService.update(+roomNumber, dto);
  }

  @Delete(':roomNumber')
  @ApiOperation({ summary: 'Delete a room' })
  remove(@Param('roomNumber') roomNumber: string) {
    return this.roomsService.delete(+roomNumber);
  }
}
