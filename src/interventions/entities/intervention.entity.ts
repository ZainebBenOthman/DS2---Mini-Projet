import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  ManyToMany,
  JoinColumn,
  JoinTable,
} from 'typeorm';

import { User } from '../../users/user.entity.js';
import { Device } from '../../devices/entities/device.entity/device.entity.js';
import { SparePart } from '../../parts/entities/spare-part.entity/spare-part.entity.js';

// Na3mlou table esmha interventions fel base
@Entity('interventions')
export class Intervention {

  // ID unique yetgeneri automatiquement
  @PrimaryGeneratedColumn()
  id: number;

  // Date mta3 el intervention
  @Column({ type: 'datetime' })
  date: Date;

  // Description mta3 el réparation
  @Column({ type: 'text' })
  description: string;

  // Technicien wa7ed ynajem ya3mel barcha interventions
  @ManyToOne(() => User, { nullable: false })
  @JoinColumn({ name: 'technician_id' })
  technician: User;

  // Appareil wa7ed ynajem ya3mel plusieurs interventions
  // Ama kol intervention tet3ala9 b appareil wa7ed
  @ManyToOne(() => Device, { nullable: false })
  @JoinColumn({ name: 'device_id' })
  device: Device;

  // Intervention wa7da tnajem testa3mel barcha pièces
  // W nafs naw3 mta3 pièce ynajem yetsta3mel
  // fi plusieurs interventions
  @ManyToMany(() => SparePart)
  @JoinTable({
    name: 'intervention_spare_parts',
    joinColumn: {
      name: 'intervention_id',
      referencedColumnName: 'id',
    },
    inverseJoinColumn: {
      name: 'spare_part_id',
      referencedColumnName: 'id',
    },
  })
  spareParts: SparePart[];
}