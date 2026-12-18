import { Module, Global } from '@nestjs/common';
import { ClientGrpcProxy } from '@nestjs/microservices';
import {
  AUTH_SERVICE_NAME,
  CATALOG_SERVICE_NAME,
  AUTH_PACKAGE_NAME,
  CATALOG_PACKAGE_NAME,
  authProtoPath,
  catalogProtoPath,
} from 'eb-protobuf';
import { AUTH_GRPC_CLIENT, AUTH_GRPC_URL, CATALOG_GRPC_CLIENT, CATALOG_GRPC_URL } from './grpc-client.tokens';
import { CatalogGatewayService } from '../graphql/catalog-gateway.service';

/**
 * One injection token per upstream, each holding its OWN `ClientGrpcProxy`.
 *
 * Why not `ClientsModule.register([...])` plus a single injected `ClientGrpc`:
 * `ClientGrpcProxy.getService(name)` resolves the underlying gRPC client with
 * `getClient(name)`, which is `grpcClients.find(c => c.hasOwnProperty(name))`.
 * When every proxy was built from one shared proto, *every* proxy had a
 * property for *every* service — `hasOwnProperty('AuthService')` was true on
 * the catalog proxy too, so the first registered proxy always won and auth
 * calls silently went to catalog-backend (`UNIMPLEMENTED: ValidateToken`).
 *
 * The per-service protos (eb-protobuf proto/v1/{service}) remove that overlap,
 * and separate proxies additionally give each token its own `url`, so the
 * lookup can only ever match the right upstream.
 */
const registerProxy = (
  token: string,
  serviceName: string,
  grpcPackage: string,
  protoPath: string[],
  urlEnv: string,
  fallbackUrl: string,
) => ({
  provide: token,
  useFactory: () => {
    const proxy = new ClientGrpcProxy({
      package: grpcPackage,
      protoPath,
      url: process.env[urlEnv] ?? fallbackUrl,
      loader: { keepCase: false, longs: Number, enums: String, defaults: true, oneofs: true },
    });
    // Resolve the service eagerly so a bad URL fails at boot, not on first use.
    proxy.getService(serviceName);
    return proxy;
  },
});

@Global()
@Module({
  providers: [
    registerProxy(CATALOG_GRPC_CLIENT, CATALOG_SERVICE_NAME, CATALOG_PACKAGE_NAME, catalogProtoPath(), CATALOG_GRPC_URL, 'localhost:5102'),
    registerProxy(AUTH_GRPC_CLIENT, AUTH_SERVICE_NAME, AUTH_PACKAGE_NAME, authProtoPath(), AUTH_GRPC_URL, 'localhost:5101'),
    CatalogGatewayService,
  ],
  exports: [CatalogGatewayService, CATALOG_GRPC_CLIENT, AUTH_GRPC_CLIENT],
})
export class GrpcClientsModule {}
