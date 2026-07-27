export type CategoriaTarifaria =
  | 'residencial'
  | 'residencial-temporal'
  | 'comercial'
  | 'oficial-deportivo-comunitario'
  | 'bombeo-agua'
  | 'bombeo-agua-potable'
  | 'industrial-artesanal'
  | 'asistencia-beneficio-culto';

export interface EquipoElectricoEntrada {
  nombre: string;
  potenciaVatios: number;
  cantidad: number;
  horasUsoDiario: number;
  diasUsoMes: number;
}

export interface CalculoTarifarioEntrada {
  categoria: CategoriaTarifaria;
  equipos: EquipoElectricoEntrada[];
}

export interface TarifaTramo {
  limiteSuperiorKwh: number | null;
  valorUsdKwh: number;
}

export interface DetalleConsumoEquipo {
  nombre: string;
  consumoKwh: number;
}

export interface TramoAplicado {
  desdeKwh: number;
  hastaKwh: number | null;
  consumoFacturadoKwh: number;
  tarifaUsdKwh: number;
  subtotalUsd: number;
}

export interface ResultadoCalculoCrudo {
  categoria: CategoriaTarifaria;
  etiquetaCategoria: string;
  periodoTarifario: number;
  consumoTotalKwh: number;
  costoEnergiaUsd: number;
  cargoComercializacionUsd: number;
  totalEstimadoUsd: number;
  detalleEquipos: DetalleConsumoEquipo[];
  tramosAplicados: TramoAplicado[];
}

export interface DetalleConsumoFormateado {
  nombre: string;
  consumo: string;
}

export interface TramoAplicadoFormateado {
  desde: string;
  hasta: string | null;
  consumoFacturado: string;
  tarifa: string;
  subtotal: string;
}

export interface ResultadoCalculoFormateado {
  categoria: string;
  periodoTarifario: string;
  consumoTotal: string;
  costoEnergia: string;
  cargoComercializacion: string;
  totalEstimado: string;
  detalleEquipos: DetalleConsumoFormateado[];
  tramosAplicados: TramoAplicadoFormateado[];
}
