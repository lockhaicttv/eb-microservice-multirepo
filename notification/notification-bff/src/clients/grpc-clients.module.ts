import { Module, Global } from '@nestjs/common';
import { ClientsModule, Transport, ClientProviderOptions } from '@nestjs/microservices';
import {
  NOTIFICATION_SERVICE_NAME,
  AUTH_SERVICE_NAME,
  NOTIFICATION_PACKAGE_NAME,
  AUTH_PACKAGE_NAME,
  notificationProtoPath,
  authProtoPath,
} from 'eb-protobuf';
import { NotificationGatewayService } from '../graphql/notification-gateway.service';
import { AuthGatewayService } from '../graphql/auth-gateway.service';

export const NOTIFICATION_GRPC_URL = 'NOTIFICATION_GRPC_URL';
export const AUTH_GRPC_URL = 'AUTH_GRPC_URL';

const defineClient = (
  name: string,
  grpcPackage: string,
  protoPath: string[],
  url: string,
): ClientProviderOptions => ({
  name,
  transport: Transport.GRPC,
  options: {
    package: grpcPackage,
    protoPath,
    url,
    loader: { keepCase: false, longs: Number, enums: String, defaults: true, oneofs: true },
  },
});

@Global()
@Module({
  imports: [
    ClientsModule.register([
      defineClient(NOTIFICATION_SERVICE_NAME, NOTIFICATION_PACKAGE_NAME, notificationProtoPath(), process.env[NOTIFICATION_GRPC_URL] ?? 'localhost:5105'),
      defineClient(AUTH_SERVICE_NAME, AUTH_PACKAGE_NAME, authProtoPath(), process.env[AUTH_GRPC_URL] ?? 'localhost:5101'),
    ]),
  ],
  providers: [NotificationGatewayService, AuthGatewayService],
  exports: [NotificationGatewayService, AuthGatewayService],
})
export class GrpcClientsModule {}