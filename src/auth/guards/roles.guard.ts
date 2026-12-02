import {
  Injectable,
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  UnauthorizedException,
} from '@nestjs/common';

import { Reflector } from '@nestjs/core';

import { Role } from '../../users/role.enum.js';

import {
  ROLES_KEY,
} from '../decorators/roles.decorator.js';

import type {
  JwtPayload,
} from '../jwt-payload.interface.js';

@Injectable()
export class RolesGuard implements CanActivate {

  constructor(
    private readonly reflector: Reflector,
  ) {}

  canActivate(context: ExecutionContext): boolean {

    // Njibou les roles autorises mel decorateur
    const requiredRoles =
      this.reflector.getAllAndOverride<Role[]>(
        ROLES_KEY,
        [
          context.getHandler(),
          context.getClass(),
        ],
      );

    // Ken mafamech role obligatoire na3tiw acces
    if (!requiredRoles || requiredRoles.length === 0) {
      return true;
    }

    // Njibou requete HTTP
    const request =
      context.switchToHttp().getRequest();

    // Njibou utilisateur mel JWT
    const user: JwtPayload | undefined = request.user;

    // Ken utilisateur mahouch connecte
    if (!user) {
      throw new UnauthorizedException(
        'Authentification obligatoire',
      );
    }

    // Nverifiw role mta3 utilisateur
    if (!requiredRoles.includes(user.role)) {

      throw new ForbiddenException(
        'Vous ne possédez pas les droits nécessaires',
      );
    }

    // Role autorise
    return true;
  }
}