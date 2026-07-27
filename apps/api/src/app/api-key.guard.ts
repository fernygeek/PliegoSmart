import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { Request } from 'express';

@Injectable()
export class ApiKeyGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<Request>();
    const apiKey = request.header('x-api-key');
    const claveEsperada =
      process.env.PLIEGOSMART_API_KEY ?? 'pliegosmart-2025';
    if (!apiKey || apiKey !== claveEsperada) {
      throw new UnauthorizedException('API Key inválida o ausente.');
    }
    return true;
  }
}
