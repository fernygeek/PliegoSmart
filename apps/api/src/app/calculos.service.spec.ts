import { BadRequestException } from '@nestjs/common';
import { CalculosService } from './calculos.service';

describe('CalculosService', () => {
  const service = new CalculosService();
  const entrada = {
    categoria: 'residencial',
    equipos: [
      {
        nombre: 'Televisor',
        potenciaVatios: 100,
        cantidad: 1,
        horasUsoDiario: 5,
        diasUsoMes: 30,
      },
    ],
  };

  it('devuelve números crudos en v1', () => {
    expect(service.calcularV1(entrada).consumoTotalKwh).toBe(15);
  });

  it('devuelve textos con unidades en v2', () => {
    expect(service.calcularV2(entrada).consumoTotal).toBe('15.00 kWh');
  });

  it('devuelve 400 para una entrada inválida', () => {
    expect(() => service.calcularV1({ equipos: [] })).toThrow(
      BadRequestException,
    );
  });
});
