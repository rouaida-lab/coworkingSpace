import { NestFactory } from '@nestjs/core';
import { Logger } from '@nestjs/common'; 
import { Transport } from '@nestjs/microservices';
import { ConfigService } from '@nestjs/config';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const logger = new Logger('Bootstrap');

  const configService = app.get(ConfigService);
  const port = configService.get<number>('port') || 3002;
  const redisHost = configService.get<string>('redis.host');
  const redisPort = configService.get<number>('redis.port');

  // Global prefix
  app.setGlobalPrefix('api');

  app.connectMicroservice({
    transport: Transport.REDIS,
    options: {
      url: `redis://${redisHost}:${redisPort}`,
    },
  });

  const config = new DocumentBuilder()
    .setTitle('Coworking Space – Email Service')
    .setDescription('API for sending transactional emails & processing queue')
    .setVersion('1.0')
    .addTag('email')
    .addTag('queue')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document, {
    swaggerOptions: { persistAuthorization: true },
  });

  await app.startAllMicroservices();
  await app.listen(port);

  logger.log('Email Service (Hybrid HTTP + Redis Microservice) is starting...');
  logger.log(`HTTP Server running on http://localhost:${port}`);
  logger.log(`Swagger UI → http://localhost:${port}/api/docs`);
  logger.log(`Redis Microservice connected to redis://${redisHost}:${redisPort}`);
  logger.log(`Application fully started and ready`);
}

bootstrap();