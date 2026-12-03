import {
  Controller,
  Post,
  Body,
  UseGuards,
  Req,
} from '@nestjs/common';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { RolesGuard } from '../auth/guards/roles.guard.js';
import { Roles } from '../auth/decorators/roles.decorator.js';
import { Role } from '../users/role.enum.js';
import { CreateInterventionDto } from './dto/create-intervention.dto.js';
import type { JwtPayload } from '../auth/jwt-payload.interface.js';
import { InterventionsService } from './interventions.service.js';

// Endpoint principal mta3 les interventions
@Controller('interventions')
export class InterventionsController {

  // Ninjectiw el service bech nesta3mlou logique métier
  constructor(
    private readonly interventionsService: InterventionsService,
  ) {}

  // Nesta3mlou POST bech ncréiw intervention jdida
  @Post()

  // Nverifiw token w role mta3 utilisateur
  @UseGuards(JwtAuthGuard, RolesGuard)

  // Ken technicien ynajem ycréé intervention
  @Roles(Role.TECH)
  create(
    @Body() createInterventionDto: CreateInterventionDto,
    @Req() request: { user: JwtPayload },
  ) {

    // Njibou ID mta3 technicien automatiquement mel JWT
    const technicianId = request.user.sub;

    // N3aytou lel service bech nsajlou intervention
    // Nverifiw stock, nna9sou stock w nbadelou statut
    return this.interventionsService.create(
      createInterventionDto,
      technicianId,
    );
  }
}