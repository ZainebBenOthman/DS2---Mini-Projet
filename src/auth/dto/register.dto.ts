import {
  IsEmail,
  IsString,
  IsNotEmpty,
  MinLength,
  MaxLength,
  IsEnum,
  IsOptional,
} from 'class-validator';

import { Role } from '../../users/role.enum.js';

export class RegisterDto {

  // Lezem email valide
  @IsEmail()
  @MaxLength(255)
  email: string;

  // Username obligatoire
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  username: string;

  // Password obligatoire : minimum 8 caracteres
  @IsString()
  @MinLength(8)
  @MaxLength(72)
  password: string;

  // Role optionnel : ken ma 3tanech role,bech na3tiweh TECH par defaut
  @IsOptional()
  @IsEnum(Role)
  role?: Role;
}