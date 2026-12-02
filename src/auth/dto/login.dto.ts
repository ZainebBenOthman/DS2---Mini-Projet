import {
  IsEmail,
  IsString,
  IsNotEmpty,
} from 'class-validator';

export class LoginDto {

  // Nverifiw format mta3 email
  @IsEmail()
  email: string;

  // Mot de passe obligatoire
  @IsString()
  @IsNotEmpty()
  password: string;
}