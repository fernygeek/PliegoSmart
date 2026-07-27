import {
  aplicarTramosTarifarios,
  calcularConsumoEquipo,
  calcularEstimacion,
  esResultadoCalculoFormateado,
  formatearResultadoCalculo,
  TARIFAS_RESIDENCIAL,
  validarEntradaCalculo,
} from '../index';

describe('cálculos compartidos de PliegoSmart', () => {
  it('calcula el consumo mensual de un equipo', () => {
    expect(
      calcularConsumoEquipo({
        nombre: 'Refrigeradora',
        potenciaVatios: 200,
        cantidad: 1,
        horasUsoDiario: 8,
        diasUsoMes: 30,
      }),
    ).toBe(48);
  });

  it('aplica incrementalmente varios tramos residenciales', () => {
    const tramos = aplicarTramosTarifarios(125, TARIFAS_RESIDENCIAL);
    expect(tramos).toHaveLength(3);
    expect(tramos.map((tramo) => tramo.consumoFacturadoKwh)).toEqual([
      50, 50, 25,
    ]);
    expect(
      tramos.reduce((total, tramo) => total + tramo.subtotalUsd, 0),
    ).toBeCloseTo(11.575);
  });

  it('calcula otra categoría de bajo voltaje', () => {
    const resultado = calcularEstimacion({
      categoria: 'comercial',
      equipos: [
        {
          nombre: 'Iluminación',
          potenciaVatios: 1000,
          cantidad: 1,
          horasUsoDiario: 10,
          diasUsoMes: 31,
        },
      ],
    });
    expect(resultado.consumoTotalKwh).toBe(310);
    expect(resultado.costoEnergiaUsd).toBeCloseTo(28.63);
    expect(resultado.tramosAplicados).toHaveLength(2);
  });

  it('rechaza datos inválidos', () => {
    const validacion = validarEntradaCalculo({
      categoria: 'inexistente',
      equipos: [],
    });
    expect(validacion.esValido).toBe(false);
    expect(validacion.errores).toHaveLength(2);
  });

  it('formatea y valida estructuralmente la respuesta v2', () => {
    const formateado = formatearResultadoCalculo(
      calcularEstimacion({
        categoria: 'residencial',
        equipos: [
          {
            nombre: 'Televisor',
            potenciaVatios: 125,
            cantidad: 1,
            horasUsoDiario: 4,
            diasUsoMes: 30,
          },
        ],
      }),
    );
    expect(formateado.consumoTotal).toBe('15.00 kWh');
    expect(formateado.periodoTarifario).toBe('2025');
    expect(formateado.totalEstimado).toMatch(/^USD \d+\.\d{2}$/);
    expect(esResultadoCalculoFormateado(formateado)).toBe(true);
    expect(
      esResultadoCalculoFormateado({ ...formateado, consumoTotal: '15' }),
    ).toBe(false);
  });
});
