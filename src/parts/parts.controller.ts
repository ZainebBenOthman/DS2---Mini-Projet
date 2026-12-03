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
} from '@nestjs/common';

import { PartsService } from './parts.service';
import { CreatePartDto } from './dto/create-part.dto';
import { UpdatePartDto } from './dto/update-part.dto';

// Controller eli yetkafal bel requetes HTTP mtaa el stock
@Controller('parts')

// Nverifiw les donnees eli yabaathhom el utilisateur
@UsePipes(new ValidationPipe({
  whitelist: true,
  forbidNonWhitelisted: true,
}))
export class PartsController {

  // Ninjectiw el service bech nestaamlou les fonctions mteaou
  constructor(
    private readonly partsService: PartsService,
  ) {}

  // Njibou les pieces lkol mel stock
  @Get()
  findAll() {
    return this.partsService.findAll();
  }

  // Nzidou piece jdida fel stock
  @Post()
  create(@Body() dto: CreatePartDto) {
    return this.partsService.create(dto);
  }

  // Nbaddlou el stock wala el soum mtaa piece
  @Patch(':id')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdatePartDto,
  ) {
    return this.partsService.update(id, dto);
  }

  // Nfaskhou piece mel stock bel ID mteaha
  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.partsService.remove(id);
  }
}