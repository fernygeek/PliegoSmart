import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import {
  ApiBody,
  ApiOperation,
  ApiResponse,
  ApiSecurity,
  ApiTags,
} from '@nestjs/swagger';
import {
  ResultadoCalculoCrudo,
  ResultadoCalculoFormateado,
} from '@pliegosmart/shared';
import { ApiKeyGuard } from './api-key.guard';
import {
  CalculoTarifarioDto,
  ErrorRespuestaDto,
  ResultadoCalculoCrudoDto,
  ResultadoCalculoFormateadoDto,
} from './calculos.dto';
import { CalculosService } from './calculos.service';

@ApiTags('Cálculos')
@Controller()
export class CalculosController {
  constructor(private readonly calculosService: CalculosService) {}

  @Post('v1/calculos')
  @ApiOperation({ summary: 'Calcula valores numéricos crudos' })
  @ApiBody({ type: CalculoTarifarioDto })
  @ApiResponse({ status: 201, type: ResultadoCalculoCrudoDto })
  @ApiResponse({ status: 400, type: ErrorRespuestaDto })
  calcularV1(@Body() entrada: unknown): ResultadoCalculoCrudo {
    return this.calculosService.calcularV1(entrada);
  }

  @Post('v2/calculos')
  @UseGuards(ApiKeyGuard)
  @ApiSecurity('x-api-key')
  @ApiOperation({ summary: 'Calcula valores formateados con unidades' })
  @ApiBody({ type: CalculoTarifarioDto })
  @ApiResponse({ status: 201, type: ResultadoCalculoFormateadoDto })
  @ApiResponse({ status: 400, type: ErrorRespuestaDto })
  @ApiResponse({ status: 401, type: ErrorRespuestaDto })
  calcularV2(@Body() entrada: unknown): ResultadoCalculoFormateado {
    return this.calculosService.calcularV2(entrada);
  }
}
