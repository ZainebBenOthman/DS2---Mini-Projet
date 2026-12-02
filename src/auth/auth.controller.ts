import {
  Controller,
  Post,
  Body,
  Req,
  UseGuards,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';

import { AuthService } from './auth.service.js';

import { RegisterDto } from './dto/register.dto.js';
import { LoginDto } from './dto/login.dto.js';

import {
  OptionalJwtAuthGuard,
} from './guards/optional-jwt-auth.guard.js';

import type {
  JwtPayload,
} from './jwt-payload.interface.js';

// Les endpoints yabdew bel /auth
@Controller('auth')
export class AuthController {

  constructor(
    private readonly authService: AuthService,
  ) {}

  // POST /auth/register
  // Endpoint bech l'utilisateur ya3mel inscription

  @Post('register')
  @UseGuards(OptionalJwtAuthGuard)
  register(
    @Body() registerDto: RegisterDto,
    @Req() request: { user?: JwtPayload },
  ) {

    // Nba3thou les donnees lel service + utilisateur connecte ken fama
    return this.authService.register(
      registerDto,
      request.user,
    );
  }

  // POST /auth/login
  // Endpoint bech l'utilisateur ya3mel connexion

  @Post('login')
  @HttpCode(HttpStatus.OK)
  login(@Body() loginDto: LoginDto) {

    return this.authService.login(loginDto);
  }
}