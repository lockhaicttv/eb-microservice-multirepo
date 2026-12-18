import { NestFactory } from '@nestjs/core';
import { Transport, MicroserviceOptions } from '@nestjs/microservices';
import { Logger } from '@nestjs/common';
import { AppModule } from './app.module';
import { notificationProtoPath, NOTIFICATION_PACKAGE_NAME } from 'eb-protobuf';

async function bootstrap() {
  const url = process.env.GRPC_URL ?? '0.0.0.0:5105';
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(AppModule, {
    transport: Transport.GRPC,
    options: {
      package: NOTIFICATION_PACKAGE_NAME,
      protoPath: notificationProtoPath(),
      url,
      loader: {
        keepCase: false,
        longs: Number,
        enums: String,
        defaults: true,
        oneofs: true,
      },
    },
  });
  await app.listen();
  Logger.log(`gRPC notification backend listening on ${url}`, 'Bootstrap');
}
bootstrap();