import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app/app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const globalPrefix = 'api';
  app.setGlobalPrefix(globalPrefix);

  app.enableCors({
    origin: 'http://localhost:4200',
  });

  const swaggerConfig = new DocumentBuilder()
    .setTitle('PliegoSmart API')
    .setDescription(
      'API para calcular el consumo y costo eléctrico según las categorías del Pliego Tarifario ecuatoriano 2025.',
    )
    .setVersion('1.0')
    .addApiKey(
      {
        type: 'apiKey',
        name: 'x-api-key',
        in: 'header',
        description: 'API Key requerida para consumir los endpoints v2.',
      },
      'x-api-key',
    )
    .build();

  const swaggerDocument = SwaggerModule.createDocument(
    app,
    swaggerConfig,
  );

  SwaggerModule.setup(
    `${globalPrefix}/docs`,
    app,
    swaggerDocument,
  );

  const port = process.env.PORT || 3000;
  await app.listen(port);

  Logger.log(
    `🚀 Aplicación ejecutándose en: http://localhost:${port}/${globalPrefix}`,
  );
  Logger.log(
    `📚 Swagger disponible en: http://localhost:${port}/${globalPrefix}/docs`,
  );
}

bootstrap();