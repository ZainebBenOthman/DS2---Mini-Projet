import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';

// Modules mta3 Dorra
import { AuthModule } from './auth/auth.module.js';
import { UsersModule } from './users/users.module.js';

// Modules mta3 Zaineb
import { PartsModule } from './parts/parts.module.js';
import { DevicesModule } from './devices/devices.module.js';

// Module mta3 Hana
import { InterventionsModule } from './interventions/interventions.module.js';

@Module({
  imports: [

    // Bech NestJS ya9ra les variables eli fel .env
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    // Configuration mta3 connexion MySQL
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],

      useFactory: (config: ConfigService) => ({
        type: 'mysql',

        // Adresse mta3 serveur MySQL
        host: config.getOrThrow<string>('DB_HOST'),

        // Port mta3 serveur
        port: Number(config.getOrThrow('DB_PORT')),

        // Identifiant w mot de passe
        username: config.getOrThrow<string>('DB_USERNAME'),
        password: config.get<string>('DB_PASSWORD', ''),

        // Ism el base de donnees
        database: config.getOrThrow<string>('DB_DATABASE'),

        // Ychargi les entites automatiquement
        autoLoadEntities: true,

        // Ygeneri les tables automatiquement
        synchronize: true,

        // Bech MySQL ya9bel connexion locale
        extra: {
          allowPublicKeyRetrieval: true,
        },
      }),
    }),

    // Partie 1 : Dorra
    UsersModule,
    AuthModule,

    // Partie 2 : Zaineb
    PartsModule,
    DevicesModule,

    // Partie 3 : Hana
    InterventionsModule,
  ],

  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}