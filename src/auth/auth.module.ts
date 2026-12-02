import { Module } from '@nestjs/common';

import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';

import {
  ConfigModule,
  ConfigService,
} from '@nestjs/config';

import { UsersModule } from '../users/users.module.js';

import { AuthController } from './auth.controller.js';
import { AuthService } from './auth.service.js';

import { JwtStrategy } from './jwt.strategy.js';

import {
  JwtAuthGuard,
} from './guards/jwt-auth.guard.js';

import {
  RolesGuard,
} from './guards/roles.guard.js';

import {
  OptionalJwtAuthGuard,
} from './guards/optional-jwt-auth.guard.js';

@Module({

  imports: [

    // Bech nesta3mlou UsersService
    UsersModule,

    // Configuration mta3 Passport
    PassportModule.register({
      defaultStrategy: 'jwt',
    }),

    // Configuration mta3 JWT
    JwtModule.registerAsync({

      imports: [ConfigModule],

      inject: [ConfigService],

      useFactory: (config: ConfigService) => ({

        // Cle secrete mel .env
        secret:
          config.getOrThrow<string>('JWT_SECRET'),

        // Token valide pendant 1 heure
        signOptions: {
          expiresIn: 3600,
          algorithm: 'HS256',
        },
      }),
    }),
  ],

  controllers: [
    AuthController,
  ],

  providers: [
    AuthService,
    JwtStrategy,
    JwtAuthGuard,
    RolesGuard,
    OptionalJwtAuthGuard,
  ],

  // Export lel modules o5rin bech yesta3mlou AuthService wel guards
  exports: [
    AuthService,
    JwtAuthGuard,
    RolesGuard,
  ],
})
export class AuthModule {}