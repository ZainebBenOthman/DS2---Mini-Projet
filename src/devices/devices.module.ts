import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DevicesService } from './devices.service.js';
import { DevicesController } from './devices.controller.js';
import { Device } from './entities/device.entity/device.entity.js';
import { AuthModule } from '../auth/auth.module.js';

// Module eli yetkafal bel gestion mtaa les appareils
@Module({

  // Nestaamlou TypeORM wel securite mtaa Dorra
  imports: [
    TypeOrmModule.forFeature([Device]),
    AuthModule,
  ],
  // Controller eli yestakbel les requetes HTTP
  controllers: [DevicesController],

  // Service eli fih la logique mtaa gestion les appareils
  providers: [DevicesService],

  // Bech Hana tnajem testaamel el service wel repository fi partie Interventions mteaha
  exports: [DevicesService, TypeOrmModule],
})
export class DevicesModule {}