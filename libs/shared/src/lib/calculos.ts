import {
  CalculoTarifarioEntrada,
  EquipoElectricoEntrada,
  ResultadoCalculoCrudo,
  TarifaTramo,
  TramoAplicado,
} from './models';
import {
  CARGO_COMERCIALIZACION_USD,
  ETIQUETAS_CATEGORIAS,
  PERIODO_TARIFARIO,
  TARIFAS_POR_CATEGORIA,
} from './tarifas';
import { validarEntradaCalculo } from './validaciones';

function redondear(valor: number, decimales = 6): number {
  const factor = 10 ** decimales;
  return Math.round((valor + Number.EPSILON) * factor) / factor;
}

export function calcularConsumoEquipo(equipo: EquipoElectricoEntrada): number {
  return redondear(
    (equipo.potenciaVatios *
      equipo.cantidad *
      equipo.horasUsoDiario *
      equipo.diasUsoMes) /
      1000,
  );
}

export function calcularConsumoMensualTotal(
  equipos: EquipoElectricoEntrada[],
): number {
  return redondear(
    equipos.reduce(
      (total, equipo) => total + calcularConsumoEquipo(equipo),
      0,
    ),
  );
}

export function aplicarTramosTarifarios(
  consumoKwh: number,
  tarifas: TarifaTramo[],
): TramoAplicado[] {
  if (!Number.isFinite(consumoKwh) || consumoKwh < 0) {
    throw new Error('El consumo debe ser un número mayor o igual a cero.');
  }

  const tramos: TramoAplicado[] = [];
  let consumoPendiente = consumoKwh;
  let limiteAnterior = 0;

  for (const tramo of tarifas) {
    if (consumoPendiente <= 0) break;
    const capacidad =
      tramo.limiteSuperiorKwh === null
        ? consumoPendiente
        : tramo.limiteSuperiorKwh - limiteAnterior;
    const consumoFacturado = Math.min(consumoPendiente, capacidad);

    tramos.push({
      desdeKwh: limiteAnterior,
      hastaKwh: tramo.limiteSuperiorKwh,
      consumoFacturadoKwh: redondear(consumoFacturado),
      tarifaUsdKwh: tramo.valorUsdKwh,
      subtotalUsd: redondear(consumoFacturado * tramo.valorUsdKwh),
    });

    consumoPendiente = redondear(consumoPendiente - consumoFacturado);
    if (tramo.limiteSuperiorKwh !== null) {
      limiteAnterior = tramo.limiteSuperiorKwh;
    }
  }

  if (consumoPendiente > 0) {
    throw new Error('La tabla tarifaria no cubre todo el consumo.');
  }
  return tramos;
}

export function calcularEstimacion(
  entrada: CalculoTarifarioEntrada,
): ResultadoCalculoCrudo {
  const validacion = validarEntradaCalculo(entrada);
  if (!validacion.esValido) {
    throw new Error(validacion.errores.join(' '));
  }

  const detalleEquipos = entrada.equipos.map((equipo) => ({
    nombre: equipo.nombre.trim(),
    consumoKwh: calcularConsumoEquipo(equipo),
  }));
  const consumoTotalKwh = redondear(
    detalleEquipos.reduce((total, equipo) => total + equipo.consumoKwh, 0),
  );
  const tramosAplicados = aplicarTramosTarifarios(
    consumoTotalKwh,
    TARIFAS_POR_CATEGORIA[entrada.categoria],
  );
  const costoEnergiaUsd = redondear(
    tramosAplicados.reduce((total, tramo) => total + tramo.subtotalUsd, 0),
  );

  return {
    categoria: entrada.categoria,
    etiquetaCategoria: ETIQUETAS_CATEGORIAS[entrada.categoria],
    periodoTarifario: PERIODO_TARIFARIO,
    consumoTotalKwh,
    costoEnergiaUsd,
    cargoComercializacionUsd: CARGO_COMERCIALIZACION_USD,
    totalEstimadoUsd: redondear(
      costoEnergiaUsd + CARGO_COMERCIALIZACION_USD,
    ),
    detalleEquipos,
    tramosAplicados,
  };
}
