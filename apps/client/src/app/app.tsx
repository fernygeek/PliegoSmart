import { FormEvent, useState } from 'react';
import {
  CalculoTarifarioEntrada,
  CategoriaTarifaria,
  CATEGORIAS_VALIDAS,
  ETIQUETAS_CATEGORIAS,
  EquipoElectricoEntrada,
  ResultadoCalculoCrudo,
  ResultadoCalculoFormateado,
  esResultadoCalculoFormateado,
  formatearResultadoCalculo,
  validarEntradaCalculo,
} from '@pliegosmart/shared';
import styles from './app.module.css';

const API_BASE = 'http://localhost:3000/api';

type VersionApi = 'v1' | 'v2';
type CampoNumerico = Exclude<keyof EquipoElectricoEntrada, 'nombre'>;

const equipoInicial = (): EquipoElectricoEntrada => ({
  nombre: '',
  potenciaVatios: 100,
  cantidad: 1,
  horasUsoDiario: 1,
  diasUsoMes: 30,
});

export function App() {
  const [categoria, setCategoria] =
    useState<CategoriaTarifaria>('residencial');
  const [equipos, setEquipos] = useState<EquipoElectricoEntrada[]>([
    equipoInicial(),
  ]);
  const [version, setVersion] = useState<VersionApi>('v1');
  const [apiKey, setApiKey] = useState('pliegosmart-2025');
  const [errores, setErrores] = useState<string[]>([]);
  const [resultado, setResultado] =
    useState<ResultadoCalculoFormateado | null>(null);
  const [cargando, setCargando] = useState(false);

  const actualizarNombre = (indice: number, nombre: string) => {
    setEquipos((actuales) =>
      actuales.map((equipo, posicion) =>
        posicion === indice ? { ...equipo, nombre } : equipo,
      ),
    );
  };

  const actualizarNumero = (
    indice: number,
    campo: CampoNumerico,
    valor: string,
  ) => {
    const numero = valor === '' ? Number.NaN : Number(valor);
    setEquipos((actuales) =>
      actuales.map((equipo, posicion) =>
        posicion === indice ? { ...equipo, [campo]: numero } : equipo,
      ),
    );
  };

  const calcular = async (evento: FormEvent) => {
    evento.preventDefault();
    setResultado(null);
    const entrada: CalculoTarifarioEntrada = { categoria, equipos };
    const validacion = validarEntradaCalculo(entrada);
    if (!validacion.esValido) {
      setErrores(validacion.errores);
      return;
    }

    setErrores([]);
    setCargando(true);
    try {
      const respuesta = await fetch(`${API_BASE}/${version}/calculos`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(version === 'v2' ? { 'x-api-key': apiKey } : {}),
        },
        body: JSON.stringify(entrada),
      });
      const datos: unknown = await respuesta.json().catch(() => null);

      if (!respuesta.ok) {
        const mensaje =
          typeof datos === 'object' && datos !== null && 'message' in datos
            ? (datos as { message: unknown }).message
            : null;
        const mensajes = Array.isArray(mensaje)
          ? mensaje.filter((item): item is string => typeof item === 'string')
          : [typeof mensaje === 'string' ? mensaje : `Error HTTP ${respuesta.status}.`];
        if (respuesta.status === 401) {
          mensajes.unshift('La API Key es incorrecta o no fue enviada.');
        }
        setErrores(mensajes);
        return;
      }

      if (version === 'v1') {
        setResultado(
          formatearResultadoCalculo(datos as ResultadoCalculoCrudo),
        );
      } else if (esResultadoCalculoFormateado(datos)) {
        setResultado(datos);
      } else {
        setErrores(['La respuesta de API v2 no tiene la estructura esperada.']);
      }
    } catch {
      setErrores([
        'No se pudo conectar con la API. Comprueba que el backend esté activo en el puerto 3000.',
      ]);
    } finally {
      setCargando(false);
    }
  };

  return (
    <main className={styles.page}>
      <header className={styles.hero}>
        <div>
          <span className={styles.eyebrow}>Pliego Tarifario 2025 · Ecuador</span>
          <h1>Entiende tu consumo antes de que llegue la planilla.</h1>
          <p>
            PliegoSmart estima el consumo y costo mensual de energía en bajo
            voltaje. Es una herramienta orientativa, clara y reutilizable.
          </p>
        </div>
        <div className={styles.heroBadge} aria-label="Periodo tarifario 2025">
          <span>Periodo</span>
          <strong>2025</strong>
        </div>
      </header>

      <form onSubmit={calcular} noValidate>
        <section className={styles.panel}>
          <div className={styles.sectionHeading}>
            <span>01</span>
            <div>
              <h2>Configura la estimación</h2>
              <p>Selecciona la categoría y la versión de la API.</p>
            </div>
          </div>
          <div className={styles.configGrid}>
            <label>
              Categoría tarifaria
              <select
                value={categoria}
                onChange={(e) =>
                  setCategoria(e.target.value as CategoriaTarifaria)
                }
              >
                {CATEGORIAS_VALIDAS.map((opcion) => (
                  <option key={opcion} value={opcion}>
                    {ETIQUETAS_CATEGORIAS[opcion]}
                  </option>
                ))}
              </select>
            </label>
            <fieldset className={styles.versionPicker}>
              <legend>Versión de API</legend>
              <label>
                <input
                  type="radio"
                  name="version"
                  checked={version === 'v1'}
                  onChange={() => setVersion('v1')}
                />
                <span><strong>API v1</strong> Respuesta cruda</span>
              </label>
              <label>
                <input
                  type="radio"
                  name="version"
                  checked={version === 'v2'}
                  onChange={() => setVersion('v2')}
                />
                <span><strong>API v2</strong> Respuesta formateada</span>
              </label>
            </fieldset>
            {version === 'v2' && (
              <label>
                API Key
                <input
                  type="password"
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  autoComplete="off"
                />
              </label>
            )}
          </div>
        </section>

        <section className={styles.panel}>
          <div className={styles.sectionHeading}>
            <span>02</span>
            <div>
              <h2>Registra tus equipos</h2>
              <p>Agrega hasta 50 equipos y describe su uso habitual.</p>
            </div>
          </div>
          <div className={styles.equipmentList}>
            {equipos.map((equipo, indice) => (
              <article className={styles.equipmentCard} key={indice}>
                <div className={styles.cardHeader}>
                  <h3>Equipo {indice + 1}</h3>
                  <button
                    type="button"
                    className={styles.removeButton}
                    disabled={equipos.length === 1}
                    onClick={() =>
                      setEquipos((actuales) =>
                        actuales.filter((_, posicion) => posicion !== indice),
                      )
                    }
                    aria-label={`Eliminar equipo ${indice + 1}`}
                  >
                    Eliminar
                  </button>
                </div>
                <div className={styles.fieldsGrid}>
                  <label className={styles.nameField}>
                    Nombre
                    <input
                      value={equipo.nombre}
                      onChange={(e) => actualizarNombre(indice, e.target.value)}
                      placeholder="Ej. Refrigeradora"
                      maxLength={60}
                    />
                  </label>
                  <label>
                    Potencia (W)
                    <input type="number" min="0.01" value={Number.isNaN(equipo.potenciaVatios) ? '' : equipo.potenciaVatios} onChange={(e) => actualizarNumero(indice, 'potenciaVatios', e.target.value)} />
                  </label>
                  <label>
                    Cantidad
                    <input type="number" min="1" step="1" value={Number.isNaN(equipo.cantidad) ? '' : equipo.cantidad} onChange={(e) => actualizarNumero(indice, 'cantidad', e.target.value)} />
                  </label>
                  <label>
                    Horas / día
                    <input type="number" min="0.01" max="24" step="0.25" value={Number.isNaN(equipo.horasUsoDiario) ? '' : equipo.horasUsoDiario} onChange={(e) => actualizarNumero(indice, 'horasUsoDiario', e.target.value)} />
                  </label>
                  <label>
                    Días / mes
                    <input type="number" min="1" max="31" step="1" value={Number.isNaN(equipo.diasUsoMes) ? '' : equipo.diasUsoMes} onChange={(e) => actualizarNumero(indice, 'diasUsoMes', e.target.value)} />
                  </label>
                </div>
              </article>
            ))}
          </div>
          <button
            type="button"
            className={styles.addButton}
            disabled={equipos.length >= 50}
            onClick={() => setEquipos((actuales) => [...actuales, equipoInicial()])}
          >
            + Agregar otro equipo
          </button>
        </section>

        {errores.length > 0 && (
          <section className={styles.errorBox} role="alert">
            <strong>Revisa la información</strong>
            <ul>{errores.map((error) => <li key={error}>{error}</li>)}</ul>
          </section>
        )}

        <button className={styles.submitButton} disabled={cargando}>
          {cargando ? 'Calculando…' : 'Calcular estimación'}
        </button>
      </form>

      {resultado && (
        <section className={styles.results} aria-live="polite">
          <div className={styles.resultsHeader}>
            <div>
              <span className={styles.eyebrow}>Resultado · {resultado.periodoTarifario}</span>
              <h2>{resultado.categoria}</h2>
            </div>
            <div className={styles.total}>
              <span>Total estimado</span>
              <strong>{resultado.totalEstimado}</strong>
            </div>
          </div>
          <div className={styles.metrics}>
            <div><span>Consumo total</span><strong>{resultado.consumoTotal}</strong></div>
            <div><span>Costo de energía</span><strong>{resultado.costoEnergia}</strong></div>
            <div><span>Comercialización</span><strong>{resultado.cargoComercializacion}</strong></div>
          </div>
          <div className={styles.resultDetails}>
            <div>
              <h3>Consumo por equipo</h3>
              <ul>
                {resultado.detalleEquipos.map((equipo, indice) => (
                  <li key={`${equipo.nombre}-${indice}`}>
                    <span>{equipo.nombre}</span><strong>{equipo.consumo}</strong>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3>Tramos aplicados</h3>
              <ul>
                {resultado.tramosAplicados.map((tramo, indice) => (
                  <li key={`${tramo.desde}-${indice}`}>
                    <span>{tramo.consumoFacturado} × {tramo.tarifa}</span>
                    <strong>{tramo.subtotal}</strong>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className={styles.disclaimer}>
            Esta estimación no incluye impuestos, subsidios, recolección de
            basura, bomberos ni otros rubros de la planilla eléctrica.
          </p>
        </section>
      )}
    </main>
  );
}

export default App;
