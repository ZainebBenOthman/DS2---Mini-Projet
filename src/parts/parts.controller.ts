import {
  Controller,
  Get,
  Post,
  Patch,
  Delete,
  Body,
  Param,
  ParseIntPipe,
  UsePipes,
  ValidationPipe,
  UseGuards,
} from '@nestjs/common';

import { PartsService } from './parts.service.js';
import { CreatePartDto } from './dto/create-part.dto.js';
import { UpdatePartDto } from './dto/update-part.dto.js';

// Nimportiw el guards wel roles eli aamlithom Dorra
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';
import { Role } from '../users/role.enum.js';

// Controller eli yetkafal bel gestion mtaa el stock
@Controller('parts')

// Nverifiw el token w les droits mtaa utilisateur
@UseGuards(JwtAuthGuard, RolesGuard)

// Nverifiw les donnees eli yabaathhom utilisateur
@UsePipes(new ValidationPipe({
  whitelist: true,
  forbidNonWhitelisted: true,
}))
export class PartsController {

  // Ninjectiw el service mtaa el stock
  constructor(
    private readonly partsService: PartsService,
  ) {}

  // ADMIN w TECH ynajmou ychoufou el stock
  @Get()
  @Roles(Role.ADMIN, Role.TECH)
  findAll() {
    return this.partsService.findAll();
  }

  // Ken ADMIN ynajem yzid piece jdida
  @Post()
  @Roles(Role.ADMIN)
  create(@Body() dto: CreatePartDto) {
    return this.partsService.create(dto);
  }

  // Ken ADMIN ynajem ybaddel el stock wala el soum
  @Patch(':id')
  @Roles(Role.ADMIN)
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdatePartDto,
  ) {
    return this.partsService.update(id, dto);
  }

  // Ken ADMIN ynajem yfasakh piece
  @Delete(':id')
  @Roles(Role.ADMIN)
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.partsService.remove(id);
  }
}