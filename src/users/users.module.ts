import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { User } from './user.entity.js';
import { UsersController } from './users.controller.js';
import { UsersService } from './users.service.js';

import {
  AdminSeedService,
} from './admin-seed.service.js';

import {
  JwtAuthGuard,
} from '../auth/guards/jwt-auth.guard.js';

import {
  RolesGuard,
} from '../auth/guards/roles.guard.js';

@Module({

  // Narbtou entite User bel TypeORM
  imports: [
    TypeOrmModule.forFeature([User]),
  ],

  // Les controllers mta3 UsersModule
  controllers: [UsersController],

  // Les services wel guards
  providers: [
    UsersService,
    AdminSeedService,
    JwtAuthGuard,
    RolesGuard,
  ],

  // Export bech des modules o5rin ynajmou yesta3mlou UsersService
  exports: [
    UsersService,
  ],
})
export class UsersModule {}