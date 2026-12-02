import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PartsModule } from './parts/parts.module';
import { DevicesModule } from './devices/devices.module';

@Module({
  imports: [
    // Charger le fichier .env
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    // Connecter NestJS à MySQL
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],

      useFactory: (config: ConfigService) => ({
        type: 'mysql',
        host: config.get<string>('DB_HOST'),
        port: Number(config.get('DB_PORT')),
        username: config.get<string>('DB_USERNAME'),
        password: config.get<string>('DB_PASSWORD'),
        database: config.get<string>('DB_DATABASE'),

        // Charger automatiquement les entités
        autoLoadEntities: true,

        // Créer les tables automatiquement en local
        synchronize: true,
      }),
    }),

    PartsModule,

    DevicesModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}