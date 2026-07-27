import {
  ResultadoCalculoCrudo,
  ResultadoCalculoFormateado,
} from './models';

export function formatearConsumo(consumoKwh: number): string {
  return `${consumoKwh.toFixed(2)} kWh`;
}

export function formatearDinero(valorUsd: number): string {
  return `USD ${valorUsd.toFixed(2)}`;
}

export function formatearPeriodo(periodo: number): string {
  return String(periodo);
}

export function formatearResultadoCalculo(
  resultado: ResultadoCalculoCrudo,
): ResultadoCalculoFormateado {
  return {
    categoria: resultado.etiquetaCategoria,
    periodoTarifario: formatearPeriodo(resultado.periodoTarifario),
    consumoTotal: formatearConsumo(resultado.consumoTotalKwh),
    costoEnergia: formatearDinero(resultado.costoEnergiaUsd),
    cargoComercializacion: formatearDinero(
      resultado.cargoComercializacionUsd,
    ),
    totalEstimado: formatearDinero(resultado.totalEstimadoUsd),
    detalleEquipos: resultado.detalleEquipos.map((equipo) => ({
      nombre: equipo.nombre,
      consumo: formatearConsumo(equipo.consumoKwh),
    })),
    tramosAplicados: resultado.tramosAplicados.map((tramo) => ({
      desde: formatearConsumo(tramo.desdeKwh),
      hasta:
        tramo.hastaKwh === null ? null : formatearConsumo(tramo.hastaKwh),
      consumoFacturado: formatearConsumo(tramo.consumoFacturadoKwh),
      tarifa: `USD ${tramo.tarifaUsdKwh.toFixed(4)}/kWh`,
      subtotal: formatearDinero(tramo.subtotalUsd),
    })),
  };
}
