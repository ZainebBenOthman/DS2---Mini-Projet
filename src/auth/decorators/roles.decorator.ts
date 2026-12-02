import { SetMetadata } from '@nestjs/common';
import { Role } from '../../users/role.enum.js';

// Cle bech na7fdhou biha les roles autorises
export const ROLES_KEY = 'roles';

// Decorateur bech n7adou chkoun ynajem yaccedi lel endpoint
export const Roles = (...roles: Role[]) =>
  SetMetadata(ROLES_KEY, roles);