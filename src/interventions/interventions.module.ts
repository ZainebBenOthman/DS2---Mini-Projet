import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { InterventionsController } from './interventions.controller.js';
import { InterventionsService } from './interventions.service.js';

import { Intervention } from './entities/intervention.entity.js';
import { User } from '../users/user.entity.js';
import { Device } from '../devices/entities/device.entity/device.entity.js';
import { SparePart } from '../parts/entities/spare-part.entity/spare-part.entity.js';

@Module({

  // Nregistriw les entités eli nest7a9ouhom Bech nesta3mlouhom fel base de données
  imports: [
    TypeOrmModule.forFeature([
      Intervention,
      User,
      Device,
      SparePart,
    ]),
  ],

  // Controller eli yetkafel bel requêtes HTTP
  controllers: [InterventionsController],

  // Service eli fih logique mta3 les interventions
  providers: [InterventionsService],
})
export class InterventionsModule {}