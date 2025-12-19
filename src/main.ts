import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  const config = new DocumentBuilder()
    .setTitle('API Blog Pessoal')
    .setDescription('Documentação da API')
    .setContact(
      'Generation Brasil',
      'https://brasil.generation.org',
      'contato@generation.org',
    )
    .setVersion('1.0')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('swagger', app, document);

  process.env.TZ = 'America/Sao_Paulo';
  app.useGlobalPipes(new ValidationPipe());
  app.enableCors();

  await app.listen(4000);
}

bootstrap();
