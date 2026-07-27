import { Module } from '@nestjs/common';

import { ApiKeyGuard } from './api-key.guard';
import { CalculosController } from './calculos.controller';
import { CalculosService } from './calculos.service';

@Module({
  imports: [],
  controllers: [CalculosController],
  providers: [CalculosService, ApiKeyGuard],
})
export class AppModule {}
