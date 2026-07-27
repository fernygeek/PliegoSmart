import { ApiProperty } from '@nestjs/swagger';
import { CATEGORIAS_VALIDAS, CategoriaTarifaria } from '@pliegosmart/shared';

export class EquipoElectricoDto {
  @ApiProperty({ example: 'Refrigeradora', minLength: 2, maxLength: 60 })
  nombre!: string;
  @ApiProperty({ example: 200, minimum: 0.01, maximum: 1_000_000 })
  potenciaVatios!: number;
  @ApiProperty({ example: 1, minimum: 1, maximum: 1000 })
  cantidad!: number;
  @ApiProperty({ example: 8, minimum: 0.01, maximum: 24 })
  horasUsoDiario!: number;
  @ApiProperty({ example: 30, minimum: 1, maximum: 31 })
  diasUsoMes!: number;
}

export class CalculoTarifarioDto {
  @ApiProperty({ enum: CATEGORIAS_VALIDAS, example: 'residencial' })
  categoria!: CategoriaTarifaria;
  @ApiProperty({ type: [EquipoElectricoDto] })
  equipos!: EquipoElectricoDto[];
}

export class DetalleConsumoEquipoDto {
  @ApiProperty({ example: 'Refrigeradora' })
  nombre!: string;
  @ApiProperty({ example: 48 })
  consumoKwh!: number;
}

export class TramoAplicadoDto {
  @ApiProperty({ example: 0 })
  desdeKwh!: number;
  @ApiProperty({ example: 50, nullable: true })
  hastaKwh!: number | null;
  @ApiProperty({ example: 48 })
  consumoFacturadoKwh!: number;
  @ApiProperty({ example: 0.091 })
  tarifaUsdKwh!: number;
  @ApiProperty({ example: 4.368 })
  subtotalUsd!: number;
}

export class ResultadoCalculoCrudoDto {
  @ApiProperty({ enum: CATEGORIAS_VALIDAS })
  categoria!: CategoriaTarifaria;
  @ApiProperty({ example: 'Residencial' })
  etiquetaCategoria!: string;
  @ApiProperty({ example: 2025 })
  periodoTarifario!: number;
  @ApiProperty({ example: 48 })
  consumoTotalKwh!: number;
  @ApiProperty({ example: 4.368 })
  costoEnergiaUsd!: number;
  @ApiProperty({ example: 1.414 })
  cargoComercializacionUsd!: number;
  @ApiProperty({ example: 5.782 })
  totalEstimadoUsd!: number;
  @ApiProperty({ type: [DetalleConsumoEquipoDto] })
  detalleEquipos!: DetalleConsumoEquipoDto[];
  @ApiProperty({ type: [TramoAplicadoDto] })
  tramosAplicados!: TramoAplicadoDto[];
}

export class DetalleConsumoFormateadoDto {
  @ApiProperty({ example: 'Refrigeradora' })
  nombre!: string;
  @ApiProperty({ example: '48.00 kWh' })
  consumo!: string;
}

export class TramoAplicadoFormateadoDto {
  @ApiProperty({ example: '0.00 kWh' })
  desde!: string;
  @ApiProperty({ example: '50.00 kWh', nullable: true })
  hasta!: string | null;
  @ApiProperty({ example: '48.00 kWh' })
  consumoFacturado!: string;
  @ApiProperty({ example: 'USD 0.0910/kWh' })
  tarifa!: string;
  @ApiProperty({ example: 'USD 4.37' })
  subtotal!: string;
}

export class ResultadoCalculoFormateadoDto {
  @ApiProperty({ example: 'Residencial' })
  categoria!: string;
  @ApiProperty({ example: '2025' })
  periodoTarifario!: string;
  @ApiProperty({ example: '48.00 kWh' })
  consumoTotal!: string;
  @ApiProperty({ example: 'USD 4.37' })
  costoEnergia!: string;
  @ApiProperty({ example: 'USD 1.41' })
  cargoComercializacion!: string;
  @ApiProperty({ example: 'USD 5.78' })
  totalEstimado!: string;
  @ApiProperty({ type: [DetalleConsumoFormateadoDto] })
  detalleEquipos!: DetalleConsumoFormateadoDto[];
  @ApiProperty({ type: [TramoAplicadoFormateadoDto] })
  tramosAplicados!: TramoAplicadoFormateadoDto[];
}

export class ErrorRespuestaDto {
  @ApiProperty({ example: 400 })
  statusCode!: number;
  @ApiProperty({
    oneOf: [
      { type: 'string', example: 'Datos de entrada inválidos.' },
      {
        type: 'array',
        items: { type: 'string' },
        example: ['Debe registrar al menos un equipo eléctrico.'],
      },
    ],
  })
  message!: string | string[];
  @ApiProperty({ example: 'Bad Request' })
  error!: string;
}
