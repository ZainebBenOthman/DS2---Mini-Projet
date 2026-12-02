import {
  Controller,
  Get,
  Req,
  UseGuards,
} from '@nestjs/common';

import { UsersService } from './users.service.js';
import { Role } from './role.enum.js';

import {
  JwtAuthGuard,
} from '../auth/guards/jwt-auth.guard.js';

import {
  RolesGuard,
} from '../auth/guards/roles.guard.js';

import {
  Roles,
} from '../auth/decorators/roles.decorator.js';

import type {
  JwtPayload,
} from '../auth/jwt-payload.interface.js';

// Les endpoints yabdew bel /users
@Controller('users')
export class UsersController {

  constructor(
    private readonly usersService: UsersService,
  ) {}

  // GET /users/profile
  // Accessible uniquement lel administrateur

  @Get('profile')

  // Awel haja nverifiw token ou mba3ed nverifiw role
  @UseGuards(JwtAuthGuard, RolesGuard)

  // Ken ADMIN ynajem yaccedi
  @Roles(Role.ADMIN)

  getProfile(
    @Req() request: { user: JwtPayload },
  ) {

    // Njibou ID mel token
    const userId = request.user.sub;

    // Nraj3ou informations mta3 utilisateur
    return this.usersService.findById(userId);
  }
}