import {
  Injectable,
  ExecutionContext,
} from '@nestjs/common';

import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class OptionalJwtAuthGuard extends AuthGuard('jwt') {

  canActivate(context: ExecutionContext) {

    // Njibou requete HTTP
    const request =
      context.switchToHttp().getRequest();

    // Ken utilisateur mab3athech tokennkhaliwh ykamel lel inscription publique
    if (!request.headers.authorization) {
      return true;
    }

    // Ken ba3ath token, lezem nverifiwh
    return super.canActivate(context);
  }
}