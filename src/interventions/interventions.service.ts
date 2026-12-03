import {
  Injectable,
  BadRequestException,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';

import { DataSource } from 'typeorm';

import { Intervention } from './entities/intervention.entity.js';
import { CreateInterventionDto } from './dto/create-intervention.dto.js';

import { User } from '../users/user.entity.js';
import { Role } from '../users/role.enum.js';

import {
  Device,
  DeviceStatus,
} from '../devices/entities/device.entity/device.entity.js';

import { SparePart } from '../parts/entities/spare-part.entity/spare-part.entity.js';

@Injectable()
export class InterventionsService {

  // DataSource bech nesta3mlou les transactions TypeORM
  constructor(
    private readonly dataSource: DataSource,
  ) {}

  async create(
    dto: CreateInterventionDto,
    technicianId: number,
  ) {

    // Nebdew transaction bech les operations lkol
    // ysirou ensemble wala yetfas5ou ensemble
    return this.dataSource.transaction(async (manager) => {

      // Nlawjou 3al technicien mel ID eli jina mel JWT
      const technician = await manager.findOne(User, {
        where: { id: technicianId },
      });

      // Ken technicien mahouch mawjoud
      if (!technician) {
        throw new NotFoundException(
          'Technicien introuvable',
        );
      }

      // Net2akdou elli utilisateur technicien
      if (technician.role !== Role.TECH) {
        throw new ForbiddenException(
          'Seuls les techniciens sont autorisés',
        );
      }

      // Nlawjou 3al appareil eli bech yetssala7
      const device = await manager.findOne(Device, {
        where: { id: dto.deviceId },
        lock: { mode: 'pessimistic_write' },
      });

      // Ken appareil mahouch mawjoud
      if (!device) {
        throw new NotFoundException(
          'Appareil introuvable',
        );
      }

      // Liste bech n7otou fiha les pièces utilisées
      const spareParts: SparePart[] = [];

      // Net2akdou elli nafs el pièce ma tet3awedch
      if (
        new Set(dto.sparePartIds).size !==
        dto.sparePartIds.length
      ) {
        throw new BadRequestException(
          'Pièces de rechange dupliquées',
        );
      }

      // Nratbou les IDs bech nna9sou risque de deadlock
      const partIds = [...dto.sparePartIds]
        .sort((a, b) => a - b);

      // Ndourou 3al les pièces demandées
      for (const partId of partIds) {

        // Nlawjou 3al pièce w nverrouiwha
        // Bech stock ma yetbadelch fi nafs el wa9t
        const part = await manager.findOne(SparePart, {
          where: { id: partId },
          lock: { mode: 'pessimistic_write' },
        });

        // Ken pièce mahich mawj ouda
        if (!part) {
          throw new NotFoundException(
            `Pièce ${partId} introuvable`,
          );
        }

        // Nverifiw stock 9bal ma nna9sou
        if (part.stock < 1) {
          throw new BadRequestException(
            `Stock insuffisant pour ${part.name}`,
          );
        }

        // Nna9sou unité wa7da mel stock
        part.stock -= 1;

        // Nsajlou stock jdid fel base
        await manager.save(SparePart, part);

        // Nzidou pièce lel liste
        spareParts.push(part);
      }

      // Nbadelou statut mta3 appareil
      device.status = DeviceStatus.REPAIRING;

      // Nsajlou statut jdid fel base
      await manager.save(Device, device);

      // Ncréiw intervention jdida
      const intervention = manager.create(Intervention, {
        date: new Date(dto.date),
        description: dto.description,
        technician,
        device,
        spareParts,
      });

      // Nsajlou intervention fel base
      const saved = await manager.save(
        Intervention,
        intervention,
      );

      // Nraj3ou résultat sans données sensibles
      return {
        id: saved.id,
        date: saved.date,
        description: saved.description,
        technicianId: technician.id,
        deviceId: device.id,
        sparePartIds: spareParts.map(part => part.id),
        deviceStatus: device.status,
      };
    });
  }
}