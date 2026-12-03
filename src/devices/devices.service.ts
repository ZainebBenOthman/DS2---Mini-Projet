import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';

import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Device } from './entities/device.entity/device.entity.js';
import { CreateDeviceDto } from './dto/create-device.dto.js';

// Service eli yetkafal bel gestion mtaa les appareils
@Injectable()
export class DevicesService {

  // Ninjectiw el repository bech netaamlou maa la base
  constructor(
    @InjectRepository(Device)
    private readonly devicesRepository: Repository<Device>,
  ) {}

  // Njibou les appareils lkol mel base
  async findAll(): Promise<Device[]> {
    return this.devicesRepository.find();
  }

  // Nlawjou 3la appareil bel ID mteaou
  async findOne(id: number): Promise<Device> {
    const device = await this.devicesRepository.findOneBy({ id });

    // Ken el appareil mawjoudech nrajaou erreur 404
    if (!device) {
      throw new NotFoundException('Appareil introuvable');
    }

    return device;
  }

  // Nregistriw appareil jdid fel base
  async create(dto: CreateDeviceDto): Promise<Device> {

    // Net2akdou eli numero de serie mahouch deja mawjoud
    const existingDevice =
      await this.devicesRepository.findOneBy({
        serialNumber: dto.serialNumber,
      });

    // Ken mawjoud nrajaou erreur 409
    if (existingDevice) {
      throw new ConflictException(
        'Numero de serie deja utilise',
      );
    }

    // Naamlou lcreation mtaa appareil jdid
    const device = this.devicesRepository.create(dto);

    // Nsajlou el appareil fel base
    return this.devicesRepository.save(device);
  }

  // Nfaskhou appareil mel base
  async remove(id: number): Promise<void> {

    // Net2akdou eli el appareil mawjoud
    const device = await this.findOne(id);

    await this.devicesRepository.remove(device);
  }
}