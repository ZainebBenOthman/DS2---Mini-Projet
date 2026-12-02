import {
  Injectable,
  ConflictException,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository, QueryFailedError } from 'typeorm';
import * as bcrypt from 'bcrypt';

import { User } from './user.entity.js';
import { Role } from './role.enum.js';

@Injectable()
export class UsersService {

  constructor(

    // Repository 3tatna il permission bech najmou net3amlou m3a tableau users fel base
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,

  ) {}

  // Fonction bech nlawej 3la user bel email
  async findByEmail(email: string) {

    return this.usersRepository.findOne({
      where: {
        email: email.trim().toLowerCase(),
      },
    });
  }

  // Fonction speciale lel login,Lezem njibou password hashé bech nverifiwh
  async findForLogin(email: string) {

    return this.usersRepository
      .createQueryBuilder('user')
      .addSelect('user.password')
      .where('user.email = :email', {
        email: email.trim().toLowerCase(),
      })
      .getOne();
  }

  // Fonction bech nlawej 3la user bel ID
  async findById(id: number) {

    const user = await this.usersRepository.findOne({
      where: { id },
    });

    // Ken utilisateur mahouch mawjoud
    if (!user) {
      throw new NotFoundException(
        'Utilisateur introuvable',
      );
    }

    return user;
  }

  // Fonction bech nverifiw est ce que fama admin walla le
  async hasAdmin(): Promise<boolean> {

    return this.usersRepository.existsBy({
      role: Role.ADMIN,
    });
  }

  // Fonction bech na3mlou il creation mtaa utilisateur jdid
  async create(
    email: string,
    username: string,
    password: string,
    role: Role = Role.TECH,
  ) {

    const normalizedEmail = email.trim().toLowerCase();

    // Nverifiw ken email deja mawjoud
    const existingUser = await this.findByEmail(
      normalizedEmail,
    );

    if (existingUser) {

      // Erreur 409 : email deja utilise
      throw new ConflictException(
        'Cet email est déjà utilisé',
      );
    }

    // Bcrypt ye9bel maximum 72 octets
    if (Buffer.byteLength(password, 'utf8') > 72) {
      throw new BadRequestException(
        'Mot de passe trop long',
      );
    }

    // Nhachiw password 9bal mansajlouh
    const hashedPassword = await bcrypt.hash(
      password,
      12,
    );

    // Nprepariw utilisateur jdid
    const user = this.usersRepository.create({
      email: normalizedEmail,
      username,
      password: hashedPassword,
      role,
    });

    try {

      // Naamlou l enregistrement mtaa utilisateur fel base
      const savedUser =
        await this.usersRepository.save(user);

      // Manarj3ouch password fel reponse
      return {
        id: savedUser.id,
        email: savedUser.email,
        username: savedUser.username,
        role: savedUser.role,
      };

    } catch (error) {

      // Protection contre email duplique meme ken 2 inscriptions ysirou fard wa9t
      if (
        error instanceof QueryFailedError &&
        error.driverError?.code === 'ER_DUP_ENTRY'
      ) {
        throw new ConflictException(
          'Cet email est déjà utilisé',
        );
      }

      throw error;
    }
  }
}