import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PartsService } from './parts.service.js';
import { PartsController } from './parts.controller.js';
import { SparePart } from './entities/spare-part.entity/spare-part.entity.js';
import { AuthModule } from '../auth/auth.module.js';

// Module eli yetkafal bel gestion mtaa el stock
@Module({

   // Nestaamlou TypeORM wel systeme de securite mtaa Dorra
  imports: [
    TypeOrmModule.forFeature([SparePart]),
    AuthModule,
  ],

  // Controller eli yestakbel les requetes HTTP
  controllers: [PartsController],

  // Service eli fih la logique mtaa gestion el stock
  providers: [PartsService],

  // Bech Hana tnajem testaamel el service wel repository fi partie Interventions mteaha
  exports: [PartsService, TypeOrmModule],
})
export class PartsModule {}