import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { SparePart } from './entities/spare-part.entity/spare-part.entity.js';
import { CreatePartDto } from './dto/create-part.dto.js';
import { UpdatePartDto } from './dto/update-part.dto.js';

// Service eli yetkafal bel gestion mtaa el stock
@Injectable()
export class PartsService {

  // Ninjectiw el repository bech netaamlou m3a la base
  constructor(
    @InjectRepository(SparePart)
    private readonly partsRepository: Repository<SparePart>,
  ) {}

  // Njibou les pieces lkol mel base de donnees
  async findAll(): Promise<SparePart[]> {
    return this.partsRepository.find();
  }

  // Nlawjou 3la piece bel ID mteha
  async findOne(id: number): Promise<SparePart> {
    const part = await this.partsRepository.findOneBy({ id });

    // Ken el piece mawjoudetch nrajaou erreur 404
    if (!part) {
      throw new NotFoundException('Piece introuvable');
    }

    return part;
  }

  // Nzidou piece jdida fel stock
  async create(dto: CreatePartDto): Promise<SparePart> {
    const part = this.partsRepository.create(dto);

    // Nsajlou el piece fel base
    return this.partsRepository.save(part);
  }

  // Nbadlou el stock wala el soum mtaa piece
  async update(
    id: number,
    dto: UpdatePartDto,
  ): Promise<SparePart> {

    // Net2akdou eli el piece mawjouda
    const part = await this.findOne(id);

    // Nbadlou ken les donnees eli baathhom el utilisateur
    Object.assign(part, dto);

    return this.partsRepository.save(part);
  }

  // Nfaskhou piece mel stock
  async remove(id: number): Promise<void> {

    // Net2akdou eli el piece mawjouda
    const part = await this.findOne(id);

    await this.partsRepository.remove(part);
  }
}