import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
} from 'typeorm';

import { Role } from './role.enum.js';

// Bech na3mlou creation mtaa tableau users fel base
@Entity('users')
export class User {

  // Cle primaire automatique
  @PrimaryGeneratedColumn()
  id: number;

  // Email unique : maynajmouch zouz users yesta3mlou nafs el email
  @Column({ unique: true })
  email: string;

  // Ism utilisateur
  @Column()
  username: string;

  // Mot de passe hashé
  // select false : bech mayraja3ch password automatiquement
  @Column({ select: false })
  password: string;

  // Role par defaut TECH
  @Column({
    type: 'enum',
    enum: Role,
    default: Role.TECH,
  })
  role: Role;
}