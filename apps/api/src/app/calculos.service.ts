import { BadRequestException, Injectable } from '@nestjs/common';
import {
  CalculoTarifarioEntrada,
  ResultadoCalculoCrudo,
  ResultadoCalculoFormateado,
  calcularEstimacion,
  formatearResultadoCalculo,
  validarEntradaCalculo,
} from '@pliegosmart/shared';

@Injectable()
export class CalculosService {
  calcularV1(entrada: unknown): ResultadoCalculoCrudo {
    return calcularEstimacion(this.validar(entrada));
  }

  calcularV2(entrada: unknown): ResultadoCalculoFormateado {
    return formatearResultadoCalculo(this.calcularV1(entrada));
  }

  private validar(entrada: unknown): CalculoTarifarioEntrada {
    const resultado = validarEntradaCalculo(entrada);
    if (!resultado.esValido) {
      throw new BadRequestException(resultado.errores);
    }
    return entrada as CalculoTarifarioEntrada;
  }
}
