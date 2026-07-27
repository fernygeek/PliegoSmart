import {
  CalculoTarifarioEntrada,
  CategoriaTarifaria,
  EquipoElectricoEntrada,
  ResultadoCalculoFormateado,
} from './models';

export interface ResultadoValidacion {
  esValido: boolean;
  errores: string[];
}

export const CATEGORIAS_VALIDAS: CategoriaTarifaria[] = [
  'residencial',
  'residencial-temporal',
  'comercial',
  'oficial-deportivo-comunitario',
  'bombeo-agua',
  'bombeo-agua-potable',
  'industrial-artesanal',
  'asistencia-beneficio-culto',
];

function esNumeroFinito(valor: unknown): valor is number {
  return typeof valor === 'number' && Number.isFinite(valor);
}

export function esCategoriaTarifaria(
  valor: unknown,
): valor is CategoriaTarifaria {
  return (
    typeof valor === 'string' &&
    CATEGORIAS_VALIDAS.includes(valor as CategoriaTarifaria)
  );
}

export function validarEquipoElectrico(
  equipo: unknown,
  indice: number,
): string[] {
  const errores: string[] = [];
  const identificador = `Equipo ${indice + 1}`;

  if (typeof equipo !== 'object' || equipo === null) {
    return [`${identificador}: los datos del equipo no son válidos.`];
  }
  const datos = equipo as Partial<EquipoElectricoEntrada>;

  if (
    typeof datos.nombre !== 'string' ||
    datos.nombre.trim().length < 2 ||
    datos.nombre.trim().length > 60
  ) {
    errores.push(
      `${identificador}: el nombre debe tener entre 2 y 60 caracteres.`,
    );
  }
  if (
    !esNumeroFinito(datos.potenciaVatios) ||
    datos.potenciaVatios <= 0 ||
    datos.potenciaVatios > 1_000_000
  ) {
    errores.push(
      `${identificador}: la potencia debe ser mayor que 0 y menor o igual a 1 000 000 W.`,
    );
  }
  if (
    !esNumeroFinito(datos.cantidad) ||
    !Number.isInteger(datos.cantidad) ||
    datos.cantidad < 1 ||
    datos.cantidad > 1000
  ) {
    errores.push(
      `${identificador}: la cantidad debe ser un entero entre 1 y 1000.`,
    );
  }
  if (
    !esNumeroFinito(datos.horasUsoDiario) ||
    datos.horasUsoDiario <= 0 ||
    datos.horasUsoDiario > 24
  ) {
    errores.push(
      `${identificador}: las horas de uso diario deben ser mayores que 0 y menores o iguales a 24.`,
    );
  }
  if (
    !esNumeroFinito(datos.diasUsoMes) ||
    !Number.isInteger(datos.diasUsoMes) ||
    datos.diasUsoMes < 1 ||
    datos.diasUsoMes > 31
  ) {
    errores.push(
      `${identificador}: los días de uso deben ser un entero entre 1 y 31.`,
    );
  }
  return errores;
}

export function validarEntradaCalculo(
  entrada: unknown,
): ResultadoValidacion {
  const errores: string[] = [];
  if (typeof entrada !== 'object' || entrada === null) {
    return {
      esValido: false,
      errores: ['Los datos de entrada no son válidos.'],
    };
  }

  const datos = entrada as Partial<CalculoTarifarioEntrada>;
  if (!esCategoriaTarifaria(datos.categoria)) {
    errores.push('La categoría tarifaria seleccionada no es válida.');
  }
  if (!Array.isArray(datos.equipos)) {
    errores.push('La lista de equipos no es válida.');
  } else {
    if (datos.equipos.length === 0) {
      errores.push('Debe registrar al menos un equipo eléctrico.');
    }
    if (datos.equipos.length > 50) {
      errores.push('No se pueden registrar más de 50 equipos.');
    }
    datos.equipos.forEach((equipo, indice) => {
      errores.push(...validarEquipoElectrico(equipo, indice));
    });
  }
  return { esValido: errores.length === 0, errores };
}

const PATRON_CONSUMO = /^\d+\.\d{2} kWh$/;
const PATRON_MONEDA = /^USD \d+\.\d{2}$/;
const PATRON_TARIFA = /^USD \d+\.\d{4}\/kWh$/;

export function esResultadoCalculoFormateado(
  resultado: unknown,
): resultado is ResultadoCalculoFormateado {
  if (typeof resultado !== 'object' || resultado === null) return false;
  const datos = resultado as Partial<ResultadoCalculoFormateado>;

  if (
    typeof datos.categoria !== 'string' ||
    datos.categoria.trim().length === 0 ||
    datos.periodoTarifario !== '2025' ||
    typeof datos.consumoTotal !== 'string' ||
    !PATRON_CONSUMO.test(datos.consumoTotal) ||
    typeof datos.costoEnergia !== 'string' ||
    !PATRON_MONEDA.test(datos.costoEnergia) ||
    typeof datos.cargoComercializacion !== 'string' ||
    !PATRON_MONEDA.test(datos.cargoComercializacion) ||
    typeof datos.totalEstimado !== 'string' ||
    !PATRON_MONEDA.test(datos.totalEstimado) ||
    !Array.isArray(datos.detalleEquipos) ||
    !Array.isArray(datos.tramosAplicados)
  ) {
    return false;
  }

  return (
    datos.detalleEquipos.every(
      (equipo) =>
        typeof equipo === 'object' &&
        equipo !== null &&
        typeof equipo.nombre === 'string' &&
        equipo.nombre.trim().length > 0 &&
        typeof equipo.consumo === 'string' &&
        PATRON_CONSUMO.test(equipo.consumo),
    ) &&
    datos.tramosAplicados.every(
      (tramo) =>
        typeof tramo === 'object' &&
        tramo !== null &&
        typeof tramo.desde === 'string' &&
        PATRON_CONSUMO.test(tramo.desde) &&
        (tramo.hasta === null ||
          (typeof tramo.hasta === 'string' &&
            PATRON_CONSUMO.test(tramo.hasta))) &&
        typeof tramo.consumoFacturado === 'string' &&
        PATRON_CONSUMO.test(tramo.consumoFacturado) &&
        typeof tramo.tarifa === 'string' &&
        PATRON_TARIFA.test(tramo.tarifa) &&
        typeof tramo.subtotal === 'string' &&
        PATRON_MONEDA.test(tramo.subtotal),
    )
  );
}
