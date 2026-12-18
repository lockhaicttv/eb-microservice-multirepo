import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CATALOG_SERVICE_NAME, CATALOG_PACKAGE_NAME, catalogProtoPath } from 'eb-protobuf';
import { OrderEntity } from '../../database/entities/order.entity';
import { OrderController } from './order.controller';
import { OrderService } from './order.service';
import { OrderRepository } from './order.repository';
import { RefundCheckEligibilityHandler } from '../orkes/handlers/refund/refund-check-eligibility.handler';
import { RefundMarkRefundedHandler } from '../orkes/handlers/refund/refund-mark-refunded.handler';

@Module({
  imports: [
    TypeOrmModule.forFeature([OrderEntity]),
    ClientsModule.register([
      {
        name: CATALOG_SERVICE_NAME,
        transport: Transport.GRPC,
        options: {
          package: CATALOG_PACKAGE_NAME,
          protoPath: catalogProtoPath(),
          url: process.env.CATALOG_GRPC_URL ?? 'localhost:5102',
          loader: { keepCase: false, longs: Number, enums: String, defaults: true, oneofs: true },
        },
      },
    ]),
  ],
  controllers: [OrderController],
  providers: [
    OrderService,
    OrderRepository,
    RefundCheckEligibilityHandler,
    RefundMarkRefundedHandler,
  ],
})
export class OrderModule {}