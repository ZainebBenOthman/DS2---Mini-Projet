import { IsString, IsNotEmpty } from 'class-validator';

// DTO eli yverifi les donnees ki nzidou appareil jdid
export class CreateDeviceDto {

  // Numero de serie lezem ykoun texte w mouch feragh
  @IsString()
  @IsNotEmpty()
  serialNumber: string;

  // Marque mtaa el appareil
  @IsString()
  @IsNotEmpty()
  brand: string;

  // Modele mtaa el appareil
  @IsString()
  @IsNotEmpty()
  model: string;
}