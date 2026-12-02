import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

// Les statuts possibles mtaa el appareil
export enum DeviceStatus {
  PENDING = 'PENDING',     // Mazel yestanna fel reparation
  REPAIRING = 'REPAIRING', // Kaed yetssalah
  READY = 'READY',         // El appareil wala prete
}

// Les differents etats mtaa el appareil
export enum DeviceGrade {
  A = 'A',       // Kima jdid
  B = 'B',       // Etat behi barcha
  C = 'C',       // Etat acceptable
  NONE = 'NONE', // Mazel ma aandouch etat
}

// Entite eli tamathel les appareils electroniques fel base
@Entity('devices')
export class Device {

  // ID unique yetgener automatiquement
  @PrimaryGeneratedColumn()
  id: number;

  // Numero de serie unique bech ma ysirouch des doublons
  @Column({ unique: true })
  serialNumber: string;

  // Marque mtaa el appareil
  @Column()
  brand: string;

  // Modele mtaa el appareil
  @Column()
  model: string;

  // Statut par defaut PENDING khater mazel ma tssala7ch
  @Column({
    type: 'enum',
    enum: DeviceStatus,
    default: DeviceStatus.PENDING,
  })
  status: DeviceStatus;

  // Etat par defaut NONE khater mazel ma tkayemch
  @Column({
    type: 'enum',
    enum: DeviceGrade,
    default: DeviceGrade.NONE,
  })
  grade: DeviceGrade;
}