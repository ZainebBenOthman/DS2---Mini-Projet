import {
  Injectable,
  UnauthorizedException,
  ForbiddenException,
} from '@nestjs/common';

import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

import { UsersService } from '../users/users.service.js';
import { Role } from '../users/role.enum.js';

import { RegisterDto } from './dto/register.dto.js';
import { LoginDto } from './dto/login.dto.js';

import type { JwtPayload } from './jwt-payload.interface.js';

@Injectable()
export class AuthService {

  constructor(

    // Service mta3 gestion utilisateurs
    private readonly usersService: UsersService,

    // Service bech ngeneriw JWT
    private readonly jwtService: JwtService,

  ) {}

    //Inscription

  async register(
    registerDto: RegisterDto,
    currentUser?: JwtPayload,
  ) {

    // Role par defaut TECH
    const role = registerDto.role ?? Role.TECH;

    // Ken utilisateur y7eb ya3mel inscription d'un nouveau compte avec le rôle ADMIN. Lezem ykoun admin connecte
    if (
      role === Role.ADMIN &&
      currentUser?.role !== Role.ADMIN
    ) {

      // Erreur 403 : acces interdit
      throw new ForbiddenException(
        'Seul un admin peut créer un autre admin',
      );
    }

    // Ncreew utilisateur avec UsersService
    return this.usersService.create(
      registerDto.email,
      registerDto.username,
      registerDto.password,
      role,
    );
  }

  // ==========================
  // CONNEXION
  // ==========================

  async login(loginDto: LoginDto) {

    // Nlawej 3la utilisateur bel email
    const user =
      await this.usersService.findForLogin(
        loginDto.email,
      );

    // Ken email mahouch mawjoud
    if (!user) {
      throw new UnauthorizedException(
        'Email ou mot de passe incorrect',
      );
    }

    // Nverifiw mot de passe avec bcrypt
    const passwordValid = await bcrypt.compare(
      loginDto.password,
      user.password,
    );

    // Ken mot de passe ghalet
    if (!passwordValid) {
      throw new UnauthorizedException(
        'Email ou mot de passe incorrect',
      );
    }

    // Informations elli bech n7otouhom fel JWT
    const payload: JwtPayload = {
      sub: user.id,
      role: user.role,
    };

    // Ngeneriw Access Token
    const token =
      await this.jwtService.signAsync(payload);

    // Narj3ou token w informations utilisateur
    // Sans mot de passe
    return {
      message: 'Connexion réussie',
      access_token: token,

      user: {
        id: user.id,
        email: user.email,
        username: user.username,
        role: user.role,
      },
    };
  }
}