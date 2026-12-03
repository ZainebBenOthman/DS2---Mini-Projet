import {
  Controller,
  Get,
  Post,
  Delete,
  Body,
  Param,
  ParseIntPipe,
  UsePipes,
  ValidationPipe,
} from '@nestjs/common';

import { DevicesService } from './devices.service';
import { CreateDeviceDto } from './dto/create-device.dto';

// Controller eli yetkafal bel requetes HTTP mtaa les appareils
@Controller('devices')

// Nverifiw les donnees eli yabaathhom el utilisateur
@UsePipes(new ValidationPipe({
  whitelist: true,
  forbidNonWhitelisted: true,
}))
export class DevicesController {

  // Ninjectiw el service bech nestaamlou les fonctions mteaou
  constructor(
    private readonly devicesService: DevicesService,
  ) {}

  // Njibou les appareils lkol mel base
  @Get()
  findAll() {
    return this.devicesService.findAll();
  }

  // Nregistriw appareil jdid fel base
  @Post()
  create(@Body() dto: CreateDeviceDto) {
    return this.devicesService.create(dto);
  }

  // Nfaskhou appareil mel base bel ID mteaou
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.devicesService.remove(id);
  }
}