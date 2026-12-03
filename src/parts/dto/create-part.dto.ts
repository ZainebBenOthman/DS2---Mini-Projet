import {
  IsString,
  IsNotEmpty,
  IsInt,
  IsNumber,
  Min,
} from 'class-validator';

// DTO eli yverifi les donnees ki nzidou piece jdida
export class CreatePartDto {

  // Esm el piece lezem ykoun texte w mouch feragh
  @IsString()
  @IsNotEmpty()
  name: string;

  // Stock lezem ykoun entier w mouch negatif
  @IsInt()
  @Min(0)
  stock: number;

  // Soum el piece lezem ykoun nombre w mouch negatif
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  price: number;
}