import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

// Entite eli tamathel les pieces detachees fel base de donnees
@Entity('spare_parts')
export class SparePart {

  // ID unique yetgener automatiquement
  @PrimaryGeneratedColumn()
  id: number;

  // Esm el piece detachee
  @Column()
  name: string;

  // Quantite disponible fel stock, par defaut 0
  @Column({ type: 'int', default: 0 })
  stock: number;

  // Soum el piece avec 2 chiffres baad el virgule
  @Column({
    type: 'decimal',
    precision: 10,
    scale: 2,
  })
  price: number;
}