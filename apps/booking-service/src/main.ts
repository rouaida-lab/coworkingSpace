import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ValidationPipe } from '@nestjs/common';
import * as cookieParser from 'cookie-parser'; 
import { SeedService } from './room/database/seed.rooms.service';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.setGlobalPrefix('api');

  app.use(cookieParser()); 
  app.enableCors({
  origin: [process.env.FRONTEND_URL,process.env.FRONTEND_URL_PROD,'http://localhost:3000',process.env.NGROK_URL],
  credentials: true,
});
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
forbidNonWhitelisted: false, 
  transform: true,
  }));
   const seedService = app.get(SeedService);
  await seedService.seedRooms();

  const config = new DocumentBuilder()
    .setTitle('Booking Service')
    .setDescription('APIs for meeting room bookings')
    .setVersion('1.0')
    .addTag('bookings')
    .addCookieAuth('Authentication') 
    .build();
    
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  await app.listen(process.env.PORT || 3001);
}
bootstrap();
