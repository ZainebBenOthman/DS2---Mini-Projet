import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
} from 'typeorm';

import { User } from '../../users/user.entity.js';

// Na3mlou table esmha interventions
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
  // Ama kol intervention 3andha technicien wa7ed
  @ManyToOne(() => User, { nullable: false })

  // Na3mlou clé étrangère esmha technician_id
  @JoinColumn({ name: 'technician_id' })
  technician: User;
}