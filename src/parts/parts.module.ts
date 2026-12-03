import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PartsService } from './parts.service';
import { PartsController } from './parts.controller';
import { SparePart } from './entities/spare-part.entity/spare-part.entity';

// Module eli yetkafal bel gestion mtaa el stock
@Module({

  // Nregistriw el entite SparePart fi TypeORM
  imports: [TypeOrmModule.forFeature([SparePart])],

  // Controller eli yestakbel les requetes HTTP
  controllers: [PartsController],

  // Service eli fih la logique mtaa gestion el stock
  providers: [PartsService],

  // Bech Hana tnajem testaamel el service wel repository fi partie Interventions mteaha
  exports: [PartsService, TypeOrmModule],
})
export class PartsModule {}