import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {

  // Yverifi token mta3 utilisateur: Ken token mahouch valide walla mafamech yraja3 erreur 401
}