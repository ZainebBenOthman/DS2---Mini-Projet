import {
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';

import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';

import { UsersService } from '../users/users.service.js';

import type { JwtPayload } from './jwt-payload.interface.js';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {

  constructor(
    configService: ConfigService,
    private readonly usersService: UsersService,
  ) {

    super({

      // Njibou token mel Authorization Header
      jwtFromRequest:
        ExtractJwt.fromAuthHeaderAsBearerToken(),

      // Mane9blouch token expired
      ignoreExpiration: false,

      // Cle secrete eli mawjouda fi .env
      secretOrKey:
        configService.getOrThrow<string>('JWT_SECRET'),

      // Algorithme autorise
      algorithms: ['HS256'],
    });
  }

  // Fonction tet3ada ba3d verification mta3 JWT
  async validate(payload: JwtPayload) {

    // Nverifiw utilisateur mezel mawjoud fel base
    const user = await this.usersService
      .findById(payload.sub)
      .catch(() => {
        throw new UnauthorizedException(
          'Utilisateur non autorisé',
        );
      });

    // Nesta3mlou role actuel mel base bech role l9dim fel token maya3tich droits ghalta
    return {
      sub: user.id,
      role: user.role,
    };
  }
}