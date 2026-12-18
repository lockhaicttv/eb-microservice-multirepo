import { NestFactory } from '@nestjs/core';
import { Transport, MicroserviceOptions } from '@nestjs/microservices';
import { Logger } from '@nestjs/common';
import { AppModule } from './app.module';
import { orderProtoPath, ORDER_PACKAGE_NAME } from 'eb-protobuf';

async function bootstrap() {
  const url = process.env.GRPC_URL ?? '0.0.0.0:5103';
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(AppModule, {
    transport: Transport.GRPC,
    options: {
      package: ORDER_PACKAGE_NAME,
      protoPath: orderProtoPath(),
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
  Logger.log(`gRPC order backend listening on ${url}`, 'Bootstrap');
}
bootstrap();