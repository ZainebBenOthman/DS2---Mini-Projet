import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';

import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { AuthModule } from './auth/auth.module.js';
import { UsersModule } from './users/users.module.js';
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

        // Identifiant ou mot de passe
        username: config.getOrThrow<string>('DB_USERNAME'),
        password: config.get<string>('DB_PASSWORD', ''),

        // Ism el base de donnees
        database: config.getOrThrow<string>('DB_DATABASE'),

        // Ychargi les entites automatiquement
        autoLoadEntities: true,

        // Ygeneri les tables automatiquement
        synchronize: true,
      }),
    }),

    UsersModule,
    AuthModule,
    InterventionsModule,
  ],

  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}