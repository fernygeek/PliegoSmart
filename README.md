# PliegoSmart

PliegoSmart es un estimador educativo de consumo y costo mensual de energía
eléctrica para las categorías de bajo voltaje del Pliego Tarifario ecuatoriano
2025 aplicables al grupo de empresas que incluye Empresa Eléctrica Norte.

La estimación usa la potencia, cantidad y tiempo de uso de cada equipo. Aplica
los tramos tarifarios de manera incremental y suma el cargo mensual de
comercialización de USD 1.414.

## Arquitectura

Este repositorio es un monorepo Nx:

- `apps/api`: API REST con NestJS y documentación Swagger.
- `apps/client`: aplicación web React creada con Vite.
- `libs/shared`: modelos, tarifas, validaciones, cálculos y formateadores puros.

Tanto el backend como el frontend importan `@pliegosmart/shared`. Así se evita
duplicar reglas y se obtiene el mismo cálculo y validación en ambos lados.

## Versiones

- Node.js 20.20.2
- npm 10.9.8
- Nx 19.8.14
- NestJS 10.4.22
- React 18.3.1
- Vite 5.4.21
- `@nestjs/swagger` 7.4.2
- `swagger-ui-express` 5.0.1

## Instalación y ejecución

```bash
npm install --legacy-peer-deps
npm run serve:all
```

Servicios disponibles:

- Frontend: http://localhost:4200
- Swagger: http://localhost:3000/api/docs
- API base: http://localhost:3000/api

La variable opcional `PLIEGOSMART_API_KEY` permite cambiar la clave de v2. Si no
se define, la clave de demostración es `pliegosmart-2025`.

## Endpoints

### `POST /api/v1/calculos`

No requiere autenticación. Valida la entrada y devuelve
`ResultadoCalculoCrudo`, con valores numéricos sin unidades.

### `POST /api/v2/calculos`

Requiere el header `x-api-key`. Devuelve `ResultadoCalculoFormateado`, con
consumo, dinero y periodo presentados como textos deterministas.

Ejemplo de entrada:

```json
{
  "categoria": "residencial",
  "equipos": [
    {
      "nombre": "Refrigeradora",
      "potenciaVatios": 200,
      "cantidad": 1,
      "horasUsoDiario": 8,
      "diasUsoMes": 30
    }
  ]
}
```

Ejemplo con v2:

```bash
curl -X POST http://localhost:3000/api/v2/calculos \
  -H "Content-Type: application/json" \
  -H "x-api-key: pliegosmart-2025" \
  -d '{"categoria":"residencial","equipos":[{"nombre":"Refrigeradora","potenciaVatios":200,"cantidad":1,"horasUsoDiario":8,"diasUsoMes":30}]}'
```

## Verificación

```bash
npm run lint
npm run test
npm run build
```

También se pueden ejecutar los objetivos individuales:

```bash
npx nx lint shared
npx nx test shared
npx nx build api
npx nx build client
```

## Alcance

El resultado es una estimación orientativa basada en consumo de energía, tramos
de la categoría seleccionada y cargo de comercialización. No representa una
factura oficial y no incluye impuestos, subsidios, recolección de basura,
bomberos ni otros rubros que puedan aparecer en la planilla eléctrica.
