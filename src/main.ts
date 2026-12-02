import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module.js';

async function bootstrap() {

  // Creation mta3 l'application NestJS
  const app = await NestFactory.create(AppModule);

  // Validation automatique mta3 les DTOs
  app.useGlobalPipes(
    new ValidationPipe({

      // Yaccepti ken les attributs eli mawjoudin fel DTO
      whitelist: true,

      // Yarja3 erreur ken fama attribut interdit
      forbidNonWhitelisted: true,

      // Conversion automatique mta3 les donnees
      transform: true,
    }),
  );

  // Serveur yekhdem 3al port 3000
  await app.listen(3000);
}

bootstrap();