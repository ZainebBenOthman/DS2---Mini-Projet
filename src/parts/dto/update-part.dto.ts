import {
  ValidateIf,
  IsInt,
  IsNumber,
  Min,
} from 'class-validator';

// DTO eli yverifi les donnees ki nbaddlou piece
export class UpdatePartDto {

  // Najmou nbaddlou el stock, ama mouch obligatoire
  @ValidateIf((_, value) => value !== undefined)
  @IsInt()
  @Min(0)
  stock?: number;

  // Najmou nbaddlou el soum, ama mouch obligatoire
  @ValidateIf((_, value) => value !== undefined)
  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  price?: number;
}
