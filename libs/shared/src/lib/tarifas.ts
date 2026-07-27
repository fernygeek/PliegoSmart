import {
  CategoriaTarifaria,
  TarifaTramo,
} from './models';

export const PERIODO_TARIFARIO = 2025;

export const CARGO_COMERCIALIZACION_USD = 1.414;

export const ETIQUETAS_CATEGORIAS: Record<
  CategoriaTarifaria,
  string
> = {
  residencial: 'Residencial',
  'residencial-temporal': 'Residencial temporal',
  comercial: 'Comercial',
  'oficial-deportivo-comunitario':
    'Entidades oficiales, escenarios deportivos y servicio comunitario',
  'bombeo-agua': 'Bombeo de agua',
  'bombeo-agua-potable':
    'Bombeo de agua para servicio público de agua potable',
  'industrial-artesanal': 'Industrial artesanal',
  'asistencia-beneficio-culto':
    'Asistencia social, beneficio público y culto religioso',
};

export const TARIFAS_RESIDENCIAL: TarifaTramo[] = [
  { limiteSuperiorKwh: 50, valorUsdKwh: 0.091 },
  { limiteSuperiorKwh: 100, valorUsdKwh: 0.093 },
  { limiteSuperiorKwh: 150, valorUsdKwh: 0.095 },
  { limiteSuperiorKwh: 200, valorUsdKwh: 0.097 },
  { limiteSuperiorKwh: 250, valorUsdKwh: 0.099 },
  { limiteSuperiorKwh: 300, valorUsdKwh: 0.101 },
  { limiteSuperiorKwh: 350, valorUsdKwh: 0.103 },
  { limiteSuperiorKwh: 500, valorUsdKwh: 0.105 },
  { limiteSuperiorKwh: 700, valorUsdKwh: 0.1285 },
  { limiteSuperiorKwh: 1000, valorUsdKwh: 0.145 },
  { limiteSuperiorKwh: 1500, valorUsdKwh: 0.1709 },
  { limiteSuperiorKwh: 2500, valorUsdKwh: 0.2752 },
  { limiteSuperiorKwh: 3500, valorUsdKwh: 0.436 },
  { limiteSuperiorKwh: null, valorUsdKwh: 0.6812 },
];

export const TARIFAS_RESIDENCIAL_TEMPORAL: TarifaTramo[] = [
  { limiteSuperiorKwh: null, valorUsdKwh: 0.1285 },
];

export const TARIFAS_COMERCIAL: TarifaTramo[] = [
  { limiteSuperiorKwh: 300, valorUsdKwh: 0.092 },
  { limiteSuperiorKwh: null, valorUsdKwh: 0.103 },
];

export const TARIFAS_OFICIAL_DEPORTIVO_COMUNITARIO: TarifaTramo[] = [
  { limiteSuperiorKwh: 300, valorUsdKwh: 0.082 },
  { limiteSuperiorKwh: null, valorUsdKwh: 0.093 },
];

export const TARIFAS_BOMBEO_AGUA: TarifaTramo[] = [
  { limiteSuperiorKwh: 300, valorUsdKwh: 0.072 },
  { limiteSuperiorKwh: null, valorUsdKwh: 0.083 },
];

export const TARIFAS_BOMBEO_AGUA_POTABLE: TarifaTramo[] = [
  { limiteSuperiorKwh: 300, valorUsdKwh: 0.058 },
  { limiteSuperiorKwh: null, valorUsdKwh: 0.066 },
];

export const TARIFAS_INDUSTRIAL_ARTESANAL: TarifaTramo[] = [
  { limiteSuperiorKwh: 300, valorUsdKwh: 0.073 },
  { limiteSuperiorKwh: null, valorUsdKwh: 0.089 },
];

export const TARIFAS_ASISTENCIA_BENEFICIO_CULTO: TarifaTramo[] = [
  { limiteSuperiorKwh: 100, valorUsdKwh: 0.034 },
  { limiteSuperiorKwh: 200, valorUsdKwh: 0.036 },
  { limiteSuperiorKwh: 300, valorUsdKwh: 0.038 },
  { limiteSuperiorKwh: null, valorUsdKwh: 0.063 },
];

export const TARIFAS_POR_CATEGORIA: Record<
  CategoriaTarifaria,
  TarifaTramo[]
> = {
  residencial: TARIFAS_RESIDENCIAL,
  'residencial-temporal': TARIFAS_RESIDENCIAL_TEMPORAL,
  comercial: TARIFAS_COMERCIAL,
  'oficial-deportivo-comunitario':
    TARIFAS_OFICIAL_DEPORTIVO_COMUNITARIO,
  'bombeo-agua': TARIFAS_BOMBEO_AGUA,
  'bombeo-agua-potable': TARIFAS_BOMBEO_AGUA_POTABLE,
  'industrial-artesanal': TARIFAS_INDUSTRIAL_ARTESANAL,
  'asistencia-beneficio-culto':
    TARIFAS_ASISTENCIA_BENEFICIO_CULTO,
};