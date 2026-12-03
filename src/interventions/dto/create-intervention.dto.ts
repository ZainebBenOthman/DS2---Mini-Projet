import {
  IsString,
  IsNotEmpty,
  IsDateString,
  IsInt,
  IsPositive,
  IsArray,
  ArrayUnique,
} from 'class-validator';

export class CreateInterventionDto {

  // Nverifiw elli date mta3 intervention valide
  @IsDateString()
  date: string;

  // Description mta3 réparation
  // Lezem tkoun texte w moch fergha
  @IsString()
  @IsNotEmpty()
  description: string;

  // ID mta3 appareil eli bech yetssala7
  @IsInt()
  @IsPositive()
  deviceId: number;

  // Liste des IDs mta3 les pièces de rechange
  // Nverifiw elli les IDs positifs w ma yet3awdouch
  @IsArray()
  @ArrayUnique()
  @IsInt({ each: true })
  @IsPositive({ each: true })
  sparePartIds: number[];
}