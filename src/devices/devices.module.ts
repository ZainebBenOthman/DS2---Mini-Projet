import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DevicesService } from './devices.service';
import { DevicesController } from './devices.controller';
import { Device } from './entities/device.entity/device.entity';

// Module eli yetkafal bel gestion mtaa les appareils
@Module({

  // Nregistriw el entite Device fi TypeORM
  imports: [TypeOrmModule.forFeature([Device])],

  // Controller eli yestakbel les requetes HTTP
  controllers: [DevicesController],

  // Service eli fih la logique mtaa gestion les appareils
  providers: [DevicesService],

  // Bech Hana tnajem testaamel el service wel repository fi partie Interventions mteaha
  exports: [DevicesService, TypeOrmModule],
})
export class DevicesModule {}