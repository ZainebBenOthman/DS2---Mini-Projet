import {
  Injectable,
  OnApplicationBootstrap,
  Logger,
} from '@nestjs/common';

import { ConfigService } from '@nestjs/config';

import { UsersService } from './users.service.js';
import { Role } from './role.enum.js';

@Injectable()
export class AdminSeedService
  implements OnApplicationBootstrap {

  private readonly logger =
    new Logger(AdminSeedService.name);

  constructor(
    private readonly usersService: UsersService,
    private readonly configService: ConfigService,
  ) {}

  // Fonction texecuta ki serveur yebda
  async onApplicationBootstrap() {

    // Nverifiw fama admin deja mawjoud
    const adminExists =
      await this.usersService.hasAdmin();

    // Ken fama admin, mana3mlou chay
    if (adminExists) {
      return;
    }

    // Njibou informations mta3 admin mel .env
    const email =
      this.configService.get<string>('ADMIN_EMAIL');

    const username =
      this.configService.get<string>('ADMIN_USERNAME');

    const password =
      this.configService.get<string>('ADMIN_PASSWORD');

    // Ken fama informations ne9ssin manaamlouch compte admin
    if (!email || !username || !password) {
      this.logger.warn(
        'Configuration du premier admin manquante',
      );

      return;
    }

    // Lezem mot de passe fort
    if (
      password.length < 12 ||
      Buffer.byteLength(password, 'utf8') > 72
    ) {
      throw new Error(
        'ADMIN_PASSWORD doit avoir au moins 12 caractères et au maximum 72 octets',
      );
    }

    // Nverifiw email mahouch deja utilise
    const existingUser =
      await this.usersService.findByEmail(email);

    if (existingUser) {
      throw new Error(
        'Email du premier admin déjà utilisé',
      );
    }

    // Ncreew awel administrateur
    await this.usersService.create(
      email,
      username,
      password,
      Role.ADMIN,
    );

    this.logger.log(
      'Premier administrateur créé avec succès',
    );
  }
}