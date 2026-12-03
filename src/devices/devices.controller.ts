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
  UseGuards,
} from '@nestjs/common';

import { DevicesService } from './devices.service.js';
import { CreateDeviceDto } from './dto/create-device.dto.js';

// Nimportiw el guards wel roles eli aamlithom Dorra
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';
import { Role } from '../users/role.enum.js';

// Controller eli yetkafal bel gestion mtaa les appareils
@Controller('devices')

// Nverifiw el token wel droits mtaa utilisateur
@UseGuards(JwtAuthGuard, RolesGuard)

// Nverifiw les donnees eli yab3athhom utilisateur
@UsePipes(new ValidationPipe({
  whitelist: true,
  forbidNonWhitelisted: true,
}))
export class DevicesController {

  // Ninjectiw el service mtaa les appareils
  constructor(
    private readonly devicesService: DevicesService,
  ) {}

  // ADMIN w TECH ynajmou ychoufou les appareils
  @Get()
  @Roles(Role.ADMIN, Role.TECH)
  findAll() {
    return this.devicesService.findAll();
  }

  // ADMIN w TECH ynajmou yregistriw appareil jdid
  @Post()
  @Roles(Role.ADMIN, Role.TECH)
  create(@Body() dto: CreateDeviceDto) {
    return this.devicesService.create(dto);
  }

  // Ken ADMIN ynajem yfasakh appareil
  @Delete(':id')
  @Roles(Role.ADMIN)
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.devicesService.remove(id);
  }
}