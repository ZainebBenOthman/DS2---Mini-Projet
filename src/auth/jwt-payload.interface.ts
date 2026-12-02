import { Role } from '../users/role.enum.js';

// Les informations eli bech n7otouhom fel token
export interface JwtPayload {

  // ID mta3 utilisateur
  sub: number;

  // Role mta3 utilisateur
  role: Role;
}